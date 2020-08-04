import DataService from '../services/DataService';
import TimeSeries from './TimeSeries';
import TimeSeriesIntervals from './TimeSeriesIntervals';
import PriceTick from './PriceTick';
import { IDataType } from './IDataType';
import { ITimeSeries } from './ITimeSeries';
import DataSlice, { SliceShape } from './DataSlice';

class Stock implements IDataType<PriceTick> {
  public symbol: StockSymbol;
  private _timeSeries: TimeSeries<PriceTick> | undefined;
  private readonly syncPromise: Promise<TimeSeries<PriceTick>>;

  constructor(symbol: StockSymbol) {
    this.symbol = symbol;
    this.syncPromise = this.fetchData(symbol)
      .then((series) => this._timeSeries = series);
    return this;
  }

  private fetchData(symbol: string) {
    return DataService
      .GetTickData(this.symbol, TimeSeriesIntervals.Intraday)
      .catch(() => { throw new Error(`There was an error loading ${symbol}`); });
  }

  public get timeSeries(): ITimeSeries<PriceTick> {
    if (!this._timeSeries) {
      throw new Error('Stock must be synced before accessing time series data.');
    }
    return this._timeSeries;
  }

  public async getDataSlicesAsync([nFeatures, nLabels] : SliceShape): Promise<Array<DataSlice<PriceTick>>> {
    if (!this._timeSeries) {
      throw new Error('Stock must be synced before accessing time series data.');
    }
    const slices = [];
    const [seriesGroupedByDay] = this._timeSeries.dataSeries.groupedBy('date');
    const counter = 0;
    const segmentCount = Math.floor(this._timeSeries.length / nFeatures) * seriesGroupedByDay.length;
    for (const series of seriesGroupedByDay) {
      for (let i = 0; i < segmentCount; i++) {
        const startingIndex = counter * segmentCount;
        const featuresDataSeries = series.slice(startingIndex, nFeatures);
        const labelsDataSeries = series.slice(startingIndex + nFeatures, startingIndex + nLabels);
        const features = new TimeSeries<PriceTick>(featuresDataSeries);
        const labels = new TimeSeries<PriceTick>(labelsDataSeries, features.analytics);
        const slice = new DataSlice<PriceTick>(features, labels);
        slices.push(slice);
      }
    }
    return slices;
  }

  public async sync(): Promise<void> {
    await this.syncPromise;
  }
}

export default Stock;
