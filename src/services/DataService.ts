import Axios from 'axios';
import PriceTick, { IPriceTickConstructor } from '../models/PriceTick';
import DataSeries from '../models/DataSeries';
import TimeSeries from '../models/TimeSeries';
import TimeSeriesIntervals from '../models/TimeSeriesIntervals';

class DataService {
  private readonly apiUrl: string;
  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }
  /**
   * Gets the time series for a given ticker.
   * If no from/to is provided, it will return all ticks for the Symbol.
   **/
  public async GetTickData(
    symbol: string,
    interval: TimeSeriesIntervals,
    from?: Date,
    to?: Date,
    includeAfterHours = false,
  ): Promise<TimeSeries<PriceTick>> {
    const response = await Axios({
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'GET',
      params: {
        from,
        includeAfterHours,
        symbol,
        to,
      },
      url: `${this.apiUrl}/intraday`,
    });
    const data = response.data;
    const priceTickData = data.map((tick: IPriceTickConstructor) => new PriceTick(tick));
    const timeSeriesData = new DataSeries<PriceTick>(priceTickData);
    return new TimeSeries(timeSeriesData);
  }
}

export default new DataService(process.env.apiUrl ?? '');
