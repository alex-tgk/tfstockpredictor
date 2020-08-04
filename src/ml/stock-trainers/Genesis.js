import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import GetSymbolData from '../utils/GetSymbolData';
import { NormalizeData } from '../../utils/DataUtils';
import { GetRandomSymbols } from '../../utils/StockUtils';
import { DeNormalizeTensor, NormalizeTensor } from '../utils/TensorUtils';
import { TrainModel } from '../ModelTools';
import TimeSeriesIntervals from '../../models/TimeSeriesIntervals.ts';

const convertStockDataToTensor = ({
  data,
  nPredictions = 1,
  shuffle = true,
}) => {
  return tf.tidy(() => {
    const batchSize = data.length;
    if (shuffle) {
      tf.util.shuffle(data);
    }
    /*
    1 prediction
    100 data points

    inputs -> 0 to 98
    labels -> 99
     */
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
    const inputTensor = tf.tensor(inputs, [batchSize, inputs[0].length]);
    const labelTensor = tf.tensor(labels, [batchSize]);

    const inputMax = inputTensor.max();
    const inputMin = inputTensor.min();
    const labelMax = labelTensor.max();
    const labelMin = labelTensor.min();

    const normalizedInputs = NormalizeTensor({
      max: inputMax,
      min: inputMin,
      tensor: inputTensor,
    });
    const normalizedLabels = NormalizeTensor({
      max: labelMax,
      min: labelMin,
      tensor: labelTensor,
    });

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

async function testModel({
  model,
  rawInput,
  tensorInput,
  symbolNames,
}) {
  // noinspection DuplicatedCode
  const {
    inputMin, inputMax, labelMin, labelMax, inputs,
  } = tensorInput;
  /**
   * Make Predictions
   */
  const { results, normalizedResults } = tf.tidy(() => {
    const normalizedPredictions = model.predict(inputs);
    return {
      normalizedResults: normalizedPredictions.dataSync(),
      results: DeNormalizeTensor({
        max: labelMax,
        min: labelMin,
        tensor: normalizedPredictions,
      }).dataSync(),
    };
  });
  const normalizedRawInput = rawInput.map((set) => NormalizeData(set));
  const normalizedExpectedResults = normalizedRawInput.map((set) => set[set.length - 1].y);
  const originalValues = rawInput.map((set) => set[set.length - 1].y);
  const predictionValues = Array.from(results).map((val) => val);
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

  /**
   * Render Scatterplot
   */
  const scatterPlotData = normalizedExpectedResults.map(
    (val, index) => ({
      x: val,
      y: normalizedResults[index],
    })
  );
  console.log({
    scatterPlotData,
  });
  await tfvis.render.scatterplot(
    {
      name: 'Predictions vs Results',
    },
    {
      values: scatterPlotData,
    },
    {
      height: 300,
      xLabel: 'Predicted Price',
      yLabel: 'Actual Price',
      zoomToFit: true,
    }
  );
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
  symbols,
  iterations,
  logFn,
  interval = TimeSeriesIntervals.Intraday,
  nPredictions = 1,
}) {
  logFn('Grabbing symbol data...');
  const symbolData = await GetSymbolData({
    interval,
    symbols,
    useCaching: true,
  });
  /*const normalizedSymbolData = symbolData.map((data) => NormalizeData(data));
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
  );*/
  /**
   * Create Tensor
   */
  const tensorData = convertStockDataToTensor({
    data: symbolData,
    nPredictions,
  });
  const { inputs, labels } = tensorData;
  /**
   * Create Model
   */
  const model = GenerateModel({
    inputShape: [symbolData[0].length - nPredictions],
    logFn,
  });
  await tfvis.show.modelSummary({
    name: 'Model Summary',
  }, model);
  logFn('Training model...');
  /**
   * Training Phase
   */
  await TrainModel(model, inputs, labels, iterations);
  logFn('Model is trained.');
  /**
   * Testing Phase
   */
  logFn('Grabbing test symbol data...');
  const testSymbols = GetRandomSymbols(symbols.length, symbols);
  const testSymbolData = await GetSymbolData({
    interval,
    symbols: testSymbols,
    useCaching: true,
  });
  const testSymbolTensors = convertStockDataToTensor({
    data: testSymbolData,
    shuffle: false,
  });
  logFn('Testing model against sample data...');
  await testModel({
    model,
    rawInput: testSymbolData,
    symbolNames: testSymbols,
    tensorInput: testSymbolTensors,
  });
  logFn('All testing complete!');
  const surface = {
    name: 'Table',
    tab: 'Charts',
  };
  await tfvis.show.layer(surface, model.getLayer(undefined, 1));
}
