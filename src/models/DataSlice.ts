import TimeSeries from './TimeSeries';

export type SliceShape = [number, number];

class DataSlice<T> {
  public features: TimeSeries<T>;
  public labels: TimeSeries<T>;
  constructor(features: TimeSeries<T>, labels: TimeSeries<T>) {
    this.features = features;
    this.labels = labels;
  }

  public async normalizeAsync() : Promise<void> {
    await this.features.normalizeAsync();
    await this.labels.normalizeAsync();
  }

  public deNormalize(vector: T) : T {
    return this.features.analytics.deNormalize(vector);
  }
}

export default DataSlice;
