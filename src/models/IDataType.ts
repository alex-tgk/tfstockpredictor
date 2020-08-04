import { ITimeSeries } from './ITimeSeries';
import DataSlice, { SliceShape } from './DataSlice';

export interface IDataType<V> {
    timeSeries: ITimeSeries<V>;
    sync: () => Promise<void>;
    getDataSlicesAsync(arg0: SliceShape): Promise<Array<DataSlice<V>>>
}
