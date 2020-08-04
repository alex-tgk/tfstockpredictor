import INormalizer from './INormalizer';

class ExcludedNormalizer implements INormalizer {
  public normalize<T>(value: T): T {
    return value;
  }
  public deNormalize<T>(value: T): T {
    return value;
  }

  public static Instance = new ExcludedNormalizer();
}

export default ExcludedNormalizer;
