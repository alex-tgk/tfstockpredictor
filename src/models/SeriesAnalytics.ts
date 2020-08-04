/* eslint-disable no-fallthrough */
import { ProjectFn } from '../utils/ObjectUtils';
import DataSeries from './DataSeries';
import TickValueTypes from './TickValuesTypes';
import PropertiesExcludedFromNormalization from './Normalization/PropertiesExcludedFromNormalization';
import ExcludedNormalizer from './Normalization/ExcludedNormalizer';
import Normalizer from './Normalization/Normalizer';
import INormalizer from './Normalization/INormalizer';
import PriceNormalizer from './Normalization/PriceNormalizer';

interface ISeriesAnalyticsNormalizationOptions {
  absoluteVolumeMin: boolean
}

const defaultNormalizerOptions: ISeriesAnalyticsNormalizationOptions = {
  absoluteVolumeMin: true,
};

class SeriesAnalytics<T> {
  private readonly priceNormalizer: Normalizer;
  private readonly normalizers: Record<any, INormalizer>;
  private dataSeries: DataSeries<T>;
  private normalizationOptions: ISeriesAnalyticsNormalizationOptions;
  constructor(dataSeries: DataSeries<T>, normalizationOptions?: ISeriesAnalyticsNormalizationOptions) {
    this.dataSeries = dataSeries;
    this.normalizationOptions = normalizationOptions || defaultNormalizerOptions;
    this.priceNormalizer = new PriceNormalizer(dataSeries);
    this.normalizers = {};
    for (const key of this.dataSeries.propertyNames) {
      this.normalizers[key] = this.chooseNormalizer(key);
    }
  }
  normalize(vector: T): T {
    return ProjectFn(vector, (key, value) => this.normalizeEntry(key, value)) as T;
  }
  deNormalize(vector: T): T {
    return ProjectFn(vector, (key, value) => this.deNormalizeEntry(key, value)) as T;
  }
  private normalizeEntry<K extends keyof T, T>(key: K, value: T): T {
    return this.normalizers[key].normalize(value);
  }
  private deNormalizeEntry<K extends keyof T, T>(key: K, value: T): T {
    return this.normalizers[key].deNormalize(value);
  }
  public chooseNormalizer(key: keyof T): INormalizer {
    let min;
    let max;
    if (PropertiesExcludedFromNormalization.includesProperty(key)) {
      return ExcludedNormalizer.Instance;
    }
    switch (key) {
      case TickValueTypes.open:
      case TickValueTypes.low:
      case TickValueTypes.high:
      case TickValueTypes.close:
        return this.priceNormalizer;
        /*      case TickValueTypes.time:
        return TimeNormalizer.Instance;*/
      case TickValueTypes.volume:
        if (this.normalizationOptions.absoluteVolumeMin) {
          min = 0;
        }
      default: {
        min = min ?? Math.min(...this.dataSeries.getValues(key));
        max = max ?? Math.max(...this.dataSeries.getValues(key));
        return new Normalizer({
          max,
          min,
        });
      }
    }
  }
}

export default SeriesAnalytics;
