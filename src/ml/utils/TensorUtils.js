/**
 * DeNormalizes A Tensor Given Initial Normalization Parameters
 * @param tensor
 * @param max
 * @param min
 * @returns {Tensor}
 */
export function DeNormalizeTensor({
  tensor, max, min,
}) {
  return tensor
    .mul(max.sub(min))
    .add(min);
}

/**
 * Normalizes A Tensor Given {min} and {max}
 * @param tensor
 * @param min
 * @param max
 * @returns {*}
 */
export function NormalizeTensor({
  tensor, min, max,
}) {
  return tensor
    .sub(min)
    .div(max.sub(min));
}
