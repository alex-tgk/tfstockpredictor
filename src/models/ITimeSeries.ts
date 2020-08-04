import DataSeries from './DataSeries';
import SeriesAnalytics from './SeriesAnalytics';

export interface ITimeSeries<T> {
    dataSeries: DataSeries<T>;
    analytics: SeriesAnalytics<T>;
    readonly normalized: DataSeries<T>;

    normalizeAsync(): Promise<void>;

    normalize(): DataSeries<T>;

    normalizedDataSeries(): any;
}
