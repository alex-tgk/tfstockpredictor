import Normalizer from './Normalizer';
import DataSeries from '../DataSeries';

class PriceNormalizer<T> extends Normalizer {
  constructor(dataSeries: DataSeries<T>) {
    super({
      max: Math.min(...dataSeries.getValues('low' as keyof T)),
      min: Math.max(...dataSeries.getValues('high' as keyof T)),
    });
  }
}

export default PriceNormalizer;
