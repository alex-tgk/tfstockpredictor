/**
 * Returns a random int inclusive of {max}.
 * @param max
 * @returns {number}
 * @constructor
 */
export function RandomInt(max) {
  return Math.floor(Math.random() * Math.floor(max));
}

/**
 * Normalizes a given point p based on {min} and {max}.
 * @param {number} p
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function Normalize(p, min, max) {
  return (p - min) / (max - min);
}

/**
 * De-normalizes a given point p based on {min} and {max}.
 * @param {number} p
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function DeNormalize(p, min, max) {
  return p * (max - min) + min;
}

/**
 * Returns an array of N length.
 * Normally used for loops.
 *
 * @param n
 * @returns {number[]}
 */
export function IterableRange(n) {
  return [...Array(n).keys()];
}

export function GetMinMax(series) {
  const min = Math.min(series.map((x) => x['low']));
  const max = Math.max(series.map((x) => x['high']));
  return {
    max,
    min,
  };
}

