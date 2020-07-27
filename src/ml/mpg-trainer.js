import * as tfvis from '@tensorflow/tfjs-vis';
import * as tf from '@tensorflow/tfjs';

function ConvertToTensor(data) {
  // Wrapping these calculations in a tidy will dispose any
  // intermediate tensors.

  return tf.tidy(() => {
    // Step 1. Shuffle the data
    tf.util.shuffle(data);

    // Step 2. Convert data to Tensor
    const inputs = data.map((d) => d.horsepower);
    const labels = data.map((d) => d.mpg);

    const inputTensor = tf.tensor2d(inputs, [inputs.length, 1]);
    const labelTensor = tf.tensor2d(labels, [labels.length, 1]);

    //Step 3. Normalize the data to the range 0 - 1 using min-max scaling
    const inputMax = inputTensor.max();
    const inputMin = inputTensor.min();
    const labelMax = labelTensor.max();
    const labelMin = labelTensor.min();

    const normalizedInputs = inputTensor.sub(inputMin).div(inputMax.sub(inputMin));
    const normalizedLabels = labelTensor.sub(labelMin).div(labelMax.sub(labelMin));

    return {
      // Return the min/max bounds so we can use them later.
      inputMax,
      inputMin,
      inputs: normalizedInputs,
      labelMax,
      labelMin,
      labels: normalizedLabels,
    };
  });
}

async function getData() {
  const carsDataReq = await fetch('https://storage.googleapis.com/tfjs-tutorials/carsData.json');
  const carsData = await carsDataReq.json();
  return carsData.map((car) => ({
    horsepower: car.Horsepower,
    mpg: car.Miles_per_Gallon,
  }))
    .filter((car) => (car.mpg != null && car.horsepower != null));
}

async function trainModel(model, inputs, labels) {
  // Prepare the model for training.
  model.compile({
    loss: tf.losses.meanSquaredError,
    metrics: ['mse'],
    optimizer: tf.train.adam(),
  });

  const batchSize = 32;
  const epochs = 100;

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

function createModel() {
  // Create a sequential model
  const model = tf.sequential();

  // Add a single input layer
  model.add(tf.layers.dense({
    inputShape: [1],
    units: 1,
    useBias: true,
  }));

  // Add an output layer
  model.add(tf.layers.dense({
    units: 1,
    useBias: true,
  }));

  return model;
}

function testModel(model, inputData, normalizationData) {
  const {
    inputMax, inputMin, labelMin, labelMax,
  } = normalizationData;

  // Generate predictions for a uniform range of numbers between 0 and 1;
  // We un-normalize the data by doing the inverse of the min-max scaling
  // that we did earlier.
  const [xs, preds] = tf.tidy(() => {
    const xVals = tf.linspace(0, 1, 100);
    const yPredictions = model.predict(xVals.reshape([100, 1]));

    const unNormXs = xVals
      .mul(inputMax.sub(inputMin))
      .add(inputMin);

    const unNormPreds = yPredictions
      .mul(labelMax.sub(labelMin))
      .add(labelMin);

    // Un-normalize the data
    return [unNormXs.dataSync(), unNormPreds.dataSync()];
  });

  const predictedPoints = Array.from(xs).map((val, i) => {
    return {
      x: val,
      y: preds[i],
    };
  });

  const originalPoints = inputData.map((d) => ({
    x: d.horsepower,
    y: d.mpg,
  }));

  tfvis.render.scatterplot(
    {
      name: 'Model Predictions vs Original Data',
    },
    {
      series: ['original', 'predicted'],
      values: [originalPoints, predictedPoints],
    },
    {
      height: 300,
      xLabel: 'Horsepower',
      yLabel: 'MPG',
    }
  );
}

export default async function RunMpgTrainerModel() {
  // Load and plot the original input data that we are going to train on.
  const data = await getData();
  const values = data.map((d) => ({
    x: d.horsepower,
    y: d.mpg,
  }));

  await tfvis.render.scatterplot(
    {
      name: 'Horsepower v MPG',
    },
    {
      values,
    },
    {
      height: 300,
      xLabel: 'Horsepower',
      yLabel: 'MPG',
    },
  );
  const model = createModel();
  tfvis.show.modelSummary({
    name: 'Model Summary',
  }, model);
  // Convert the data to a form we can use for training.
  const tensorData = ConvertToTensor(data);
  const { inputs, labels } = tensorData;

  // Train the model
  await trainModel(model, inputs, labels);
  console.log('Done Training');
  testModel(model, data, tensorData);
}
