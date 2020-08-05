import DataSeries from './DataSeries';
import Analyzer from './Analyzer';

export interface ITimeSeries<T> {
    dataSeries: DataSeries<T>;
    analytics: Analyzer<T>;
    readonly normalized: DataSeries<T>;
    normalizeAsync(): Promise<void>;
}
