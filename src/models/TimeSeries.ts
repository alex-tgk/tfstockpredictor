import DataSeries from './DataSeries';
import SeriesAnalytics from './SeriesAnalytics';
import { ITimeSeries } from './ITimeSeries';

export default class TimeSeries<T> implements ITimeSeries<T> {
  public dataSeries: DataSeries<T>;
  public analytics: SeriesAnalytics<T>;
  private _normalized?: DataSeries<T>;
  constructor(dataSeries: DataSeries<T>, analytics?: SeriesAnalytics<T>) {
    this.dataSeries = dataSeries;
    this.analytics = analytics ?? new SeriesAnalytics(dataSeries);
  }

  get length(): number {
    return this.dataSeries.data.length;
  }

  get normalized(): DataSeries<T> {
    return this._normalized ?? this.normalize();
  }

  async normalizeAsync(): Promise<void> {
    const data = this.normalizedDataSeries();
    this._normalized = new DataSeries<T>(data);
  }

  normalize(): DataSeries<T> {
    const data = this.normalizedDataSeries();
    return new DataSeries<T>(data);
  }

  normalizedDataSeries(): T[] {
    return this.dataSeries.data.map(
      (tick: T) => {
        return this.analytics.normalize(tick);
      },
    );
  }
}

