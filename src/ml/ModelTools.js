import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';

export async function TrainModel(model, inputs, labels, epochs = 50) {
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
