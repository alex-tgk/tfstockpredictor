/**
 * DeNormalizes A Tensor Given Initial Normalization Parameters
 * @param tensor
 * @param max
 * @param min
 * @returns {Tensor}
 * @constructor
 */
export function DeNormalizeTensor(tensor, max, min) {
  return tensor
    .mul(max.sub(min))
    .add(min);
}
