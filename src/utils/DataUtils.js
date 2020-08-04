/**
 * Takes in two data sets, one of x values, and one an array of
 * objects that have multiple y values in them.
 *
 * Flattens out the data set and returns an object of the form
 * {x: xValue, y0: yValue0, y1: yValue1, ...etc}
 *
 * @param xSeries
 * @param ySeries
 * @returns {*}
 */
import { IterableRange, Normalize } from './MathUtils';

export function GeneralizeDataSet(xSeries, ySeries) {
  if (xSeries.length !== ySeries.length) {
    console.trace('Your X and Y series must be the same size.');
  }
  const flattenedValues = ySeries.map((x) =>
    Object.keys(x).map((item, index) => x[item])
  );
  const mappedDataSeries = flattenedValues.map((key, index) => {
    const pointValues = flattenedValues[index].map((p, pIndex) => p);
    return {
      x: xSeries[index],
      ...Object.assign({}, ...pointValues.map((val, valIndex) => ({
        [`y${valIndex}`]: parseFloat(val),
      }))),
    };
  });
  return mappedDataSeries;
}

/**
 * Returns an array for the dimensional values in given data series.
 * {x,y0,y1} would return {1,2}
 * @param dataSeries
 * @param subDimensions
 * @returns {Array}
 */
export function GetDims(dataSeries, subDimensions = 1) {
  if (!dataSeries) {
    console.trace('A valid data series is required.');
  }
  const seriesLength = Object.keys(dataSeries[0]).length - subDimensions;
  return IterableRange(seriesLength);
}

/**
 * Normalizes data that is given in the form [{x,y},{x,y}...]
 * @param data
 * @returns {*}
 */
export function NormalizeData(data) {
  const yValues = data.map(({ y }) => parseFloat(y));
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);
  const xValues = data.map(({ x }) => x);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  return data.map(
    ({ x, y }) => ({
      x: Normalize(x, minX, maxX),
      y: Normalize(y, minY, maxY),
    })
  );
}
