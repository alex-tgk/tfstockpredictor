import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import IntervalSelections from '../../models/IntervalSelections';
import { BatchFetchPriceHistory } from '../../modules/DataGrabber';

function SetupTensor({ data, labelCount }) {
  return tf.tidy(() => {
    const strippedData = data.map((val) => Object.values(val));
  });
}

export default async function Exodus({
  symbols,
  iterations,
  logFn,
  interval = IntervalSelections.Intraday,
  labelCount = 10,
}) {
  const inputQueryParams = {
    interval,
    symbols,
  };
  const trainingData = BatchFetchPriceHistory(inputQueryParams);
  const trainingTensor = SetupTensor({
    labelCount,
    trainingData,
  });
}
