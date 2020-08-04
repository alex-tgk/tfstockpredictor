import Normalizer from './Normalizer';

class TimeNormalizer extends Normalizer {
  constructor() {
    super({
      max: 0,
      min: 390,
    });
  }
  static Instance = new TimeNormalizer();
}

export default TimeNormalizer;
