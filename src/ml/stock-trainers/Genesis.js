import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import GetSymbolData from '../utils/GetSymbolData';
import { NormalizeData } from '../../utils/DataUtils';
import { GetRandomSymbols } from '../../utils/StockUtils';
import { DeNormalizeTensor } from '../utils/TensorUtils';
import { TrainModel } from '../ModelTools';

const convertStockDataToTensor = ({
  data,
  nPredictions = 1,
  shuffle = true,
}) => {
  return tf.tidy(() => {
    if (shuffle) {
      tf.util.shuffle(data);
    }
    const inputs = data.map((set) => set.slice(0, set.length - nPredictions).map((p) => p.y));
    const labels = data.map((set) => set.slice(set.length - nPredictions, set.length).map((p) => p.y));
    /*
    Example stock history
    Company 1
    ___     _____      /
        \__/

    Company 2

    __________/--      \

    Inputs
    --------
    [
      [1,1,1,.5,0,.5,1,1,1],
      [0,0,0,0,0,.5,1,1]
    ];

    Labels
    --------
    [
      [+.5],
      [-.5]
    ]
    */
    const inputTensor = tf.tensor(inputs, [data.length, inputs[0].length]);
    const labelTensor = tf.tensor(labels, [data.length]);

    const inputMax = inputTensor.max();
    const inputMin = inputTensor.min();
    const labelMax = labelTensor.max();
    const labelMin = labelTensor.min();

    const normalizedInputs = inputTensor.sub(inputMin).div(inputMax.sub(inputMin));
    const normalizedLabels = labelTensor.sub(labelMin).div(labelMax.sub(labelMin));

    return {
      inputMax,
      inputMin,
      inputs: normalizedInputs,
      labelMax,
      labelMin,
      labels: normalizedLabels,
    };
  });
};

function testModel(model, rawInputData, tensorInputData, symbolNames) {
  // noinspection DuplicatedCode
  const {
    inputMin, inputMax, labelMin, labelMax, inputs,
  } = tensorInputData;
  /**
   * Make Predictions
   */
  const modelPredictions = tf.tidy(() => {
    const normalizedPredictions = model.predict(inputs);
    console.log({
      labelMax,
      labelMin,
    });
    return DeNormalizeTensor(normalizedPredictions, labelMax, labelMin).dataSync();
  });
  const originalValues = rawInputData.map((set) => set[set.length - 1].y);
  const predictionValues = Array.from(modelPredictions).map((val) => val);
  /**
   * Render Table
   */
  const tableValues = originalValues.map(
    (p, index) => (
      [symbolNames[index], p, predictionValues[index]]
    ));
  const surface = {
    name: 'Table',
    tab: 'Charts',
  };
  tfvis.render.table(surface, {
    headers: ['Symbol', 'Original', 'Predicted'],
    values: tableValues,
  });
}

function GenerateModel({
  logFn,
  inputShape,
}) {
  const model = tf.sequential();
  /**
   * Adding Input Layer
   */
  logFn('Input layer...');
  model.add(tf.layers.dense({
    inputShape,
    units: 100,
  }));
  /**
   * Intermediate Layers
   */
  logFn('Intermediate layers...');
  model.add(tf.layers.dense({
    units: 150,
  }));
  model.add(tf.layers.dense({
    units: 150,
  }));
  /*model.add(tf.layers.flatten());*/
  /**
   * Output Layer
   */
  logFn('Output layer...');
  model.add(tf.layers.dense({
    units: 1,
  }));
  return model;
}

export default async function Genesis({
  symbols, iterations, logFn, interval, nPredictions = 1,
}) {
  logFn('Grabbing symbol data...');
  const symbolData = await GetSymbolData({
    interval,
    symbols,
    useCaching: true,
  });
  const normalizedSymbolData = symbolData.map((data) => NormalizeData(data));
  await tfvis.render.linechart(
    {
      name: 'Share Price',
    },
    {
      values: normalizedSymbolData,
    },
    {
      height: 300,
      xLabel: 'Time',
      yLabel: 'Share Price',
      zoomToFit: true,
    }
  );
  const tensorData = convertStockDataToTensor({
    data: symbolData,
    nPredictions,
  });
  const { inputs, labels } = tensorData;
  console.log(symbolData[0].length - nPredictions);
  const model = GenerateModel({
    inputShape: [symbolData[0].length - nPredictions],
    logFn,
  });
  await tfvis.show.modelSummary({
    name: 'Model Summary',
  }, model);
  logFn('Training model...');
  // Train the model
  await TrainModel(model, inputs, labels, iterations);
  logFn('Model is trained.');
  /**
   * Testing Phase
   */
  logFn('Grabbing test symbol data...');
  const testSymbols = GetRandomSymbols(symbols.length);
  const testSymbolData = await GetSymbolData({
    interval,
    symbols: testSymbols,
  });
  const testSymbolTensors = convertStockDataToTensor({
    data: testSymbolData,
    shuffle: false,
  });
  logFn('Testing model against sample data...');
  testModel(model, testSymbolData, testSymbolTensors, testSymbols);
  logFn('All testing complete!');
}
