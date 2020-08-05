import DataSeries from './DataSeries';
import Analyzer from './Analyzer';
import { ITimeSeries } from './ITimeSeries';

export default class TimeSeries<T> implements ITimeSeries<T> {
  public dataSeries: DataSeries<T>;
  public analytics: Analyzer<T>;
  private _normalized?: DataSeries<T>;
  constructor(dataSeries: DataSeries<T>, analytics?: Analyzer<T>) {
    this.dataSeries = dataSeries;
    this.analytics = analytics ?? new Analyzer(dataSeries);
  }

  public get length(): number {
    return this.dataSeries.data.length;
  }

  public get normalized(): DataSeries<T> {
    return this._normalized ?? this.normalize();
  }

  public async normalizeAsync(): Promise<void> {
    const data = this.getNormalizedDataSeries();
    this._normalized = new DataSeries<T>(data);
  }

  public normalize(): DataSeries<T> {
    const data = this.getNormalizedDataSeries();
    return new DataSeries<T>(data);
  }

  private getNormalizedDataSeries(): T[] {
    return this.dataSeries.data.map(
      (tick: T) => {
        return this.analytics.normalize(tick);
      },
    );
  }
}

