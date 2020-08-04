import INormalizer from './INormalizer';
import { DeNormalize, Normalize } from '../../utils/MathUtils';

interface INormalizerProps {
  min: number,
  max: number,
  normalizeFn?: INormalizationFunction,
  deNormalizeFn?: INormalizationFunction
}

class Normalizer implements INormalizer {
  readonly min: number;
  readonly max: number;
  normalizeFn: INormalizationFunction;
  deNormalizeFn: INormalizationFunction;
  constructor({
    min,
    max,
    normalizeFn = Normalize,
    deNormalizeFn = DeNormalize,
  }: INormalizerProps) {
    this.min = min;
    this.max = max;
    this.normalizeFn = normalizeFn;
    this.deNormalizeFn = deNormalizeFn;
  }

  normalize(value: number): number {
    return this.normalizeFn(value, this.min, this.max);
  }

  deNormalize(value: number): number {
    return this.deNormalizeFn(value, this.min, this.max);
  }
}

export default Normalizer;
