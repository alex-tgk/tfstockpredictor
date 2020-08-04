import * as tf from '@tensorflow/tfjs';
import * as tfvis from '@tensorflow/tfjs-vis';
import TimeSeriesIntervals from '../../models/TimeSeriesIntervals.ts';
import { BatchFetchPriceHistory } from '../../modules/DataGrabber';
import { GetPropValuesByKeyGroup } from '../../utils/ObjectUtils.ts';

function sliceInputData(strippedData, estimations) {
  const inputs = strippedData.slice(0, strippedData.length - estimations);
  const labels = strippedData.slice(strippedData.length - estimations, strippedData.length);
  return {
    inputs,
    labels,
  };
}

/**
 *
 * @param {Array<Array<Object>>} data
 * @param estimations
 * @param shuffle
 * @returns {TensorContainer}
 */
function SetupTensor({
  data, estimations, shuffle = true,
}) {
  return tf.tidy(() => {
    /*
      [
          {open,high,low,close,volume},
          {open,high,low,close,volume},
      ]
       */
    const candlestickDataKeys = ['open', 'high', 'low', 'close'];
    const dataSplitByKeyNames = data.map((set) => GetPropValuesByKeyGroup(set, candlestickDataKeys));
    const { inclusive: candlestickData, exclusive: auxData } = dataSplitByKeyNames;

    /**
     *
     * LEFT OFF HERE
     *
     */

    const strippedData = data.map((val) => Object.values(val));

    const { inputs, labels } = sliceInputData(strippedData, estimations);

    const inputTensor = tf.tensor(strippedData);
  });
}

export default async function Exodus({
  symbols,
  iterations,
  logFn,
  interval = TimeSeriesIntervals.Intraday,
  estimations = 10,
}) {
  const inputQueryParams = {
    interval,
    symbols,
  };
  const trainingData = BatchFetchPriceHistory(inputQueryParams);
  const trainingTensor = SetupTensor({
    data: trainingData,
    estimations,
  });
}
