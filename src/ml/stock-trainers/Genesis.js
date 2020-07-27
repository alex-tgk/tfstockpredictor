import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import GetSymbolData from '../utils/GetSymbolData';
import { NormalizeData } from '../../utils/DataUtils';
import { GetRandomSymbols } from '../../utils/StockUtils';

const convertStockDataToTensor = (data) => {
  return tf.tidy(() => {
    tf.util.shuffle(data);
    const inputs = data.map((set) => set.slice(0, 99).map((p) => p.y));
    const labels = data.map((set) => set.slice(99, 100).map((p) => p.y));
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

function DeNormalizeTensor(normalizedPredictions, labelMax, labelMin) {
  return normalizedPredictions
    .mul(labelMax.sub(labelMin))
    .add(labelMin);
}

function testModel(model, rawInputData, tensorInputData, symbolNames) {
  // noinspection DuplicatedCode
  const {
    labelMin, labelMax, inputs,
  } = tensorInputData;
  /**
   * Make Predictions
   */
  const modelPredictions = tf.tidy(() => {
    const normalizedPredictions = model.predict(inputs);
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

async function trainModel(model, inputs, labels, epochs = 50) {
  // Prepare the model for training.
  model.compile({
    loss: tf.losses.meanSquaredError,
    metrics: ['mse'],
    optimizer: tf.train.adam(),
  });
  const batchSize = 32;
  return await model.fit(inputs, labels, {
    batchSize,
    callbacks: tfvis.show.fitCallbacks(
      {
        name: 'Training Performance',
      },
      ['loss', 'mse'],
      {
        callbacks: ['onEpochEnd'],
        height: 200,
      }
    ),
    epochs,
    shuffle: true,
  });
}

export default async function Genesis({
  symbols, iterations, logFn, interval,
}) {
  logFn('Grabbing symbol data...');
  const symbolData = await GetSymbolData({
    interval,
    symbols,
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
  const tensorData = convertStockDataToTensor(symbolData);
  const { inputs, labels } = tensorData;
  const model = tf.sequential();
  /**
   * Adding Input Layer
   */
  logFn('Input layer...');
  model.add(tf.layers.dense({
    inputShape: [99],
    units: 100,
  }));
  /**
   * Intermediate Layers
   */
  logFn('Intermediate layers...');
  model.add(tf.layers.dense({
    units: 100,
  }));
  model.add(tf.layers.dense({
    units: 100,
  }));
  /*model.add(tf.layers.flatten());*/
  /**
   * Output Layer
   */
  logFn('Output layer...');
  model.add(tf.layers.dense({
    units: 1,
  }));
  tfvis.show.modelSummary({
    name: 'Model Summary',
  }, model);
  logFn('Training model...');
  // Train the model
  await trainModel(model, inputs, labels, iterations);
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
  const testSymbolTensors = convertStockDataToTensor(testSymbolData);
  logFn('Testing model against sample data...');
  testModel(model, testSymbolData, testSymbolTensors, testSymbols);
  logFn('All testing complete!');
}
