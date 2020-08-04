import FinnHub from './FinnHub';
import moment from 'moment';
import alphavantage from 'alphavantage';
import TimeSeriesIntervals from '../models/TimeSeriesIntervals.ts';
import StorageManager from './StorageManager';

const alpha = alphavantage({
  key: process.env.alphaVantageApiKey,
});

const StockData = {
  getCandleData({
    symbol,
    resolution = 1,
    from = new moment().add(-1, 'days').valueOf(),
    to = new moment().valueOf(),
  }) {
    return FinnHub.getCandleData({
      from,
      resolution,
      symbol,
      to,
    });
  },
  async getIntraday(symbol) {
    if (sessionStorage.getItem(symbol)) {
      return JSON.parse(sessionStorage.getItem(symbol));
    }
    const data = alpha.util.polish(await alpha.data.intraday(symbol, 'compact', 'json', '1min'));
    sessionStorage.setItem(symbol, JSON.stringify(data));
    return data;
  },
  getQuote(symbol) {
    return FinnHub.getQuote(symbol);
  },
  async getSymbols(keywords) {
    return alpha.util.polish(await alpha.data.search(keywords));
  },
  async getTimeSeries({
    symbol,
    interval,
    useCaching = false,
    dataLength = 'compact',
    dataFormat = 'json',
  }) {
    let result;
    if (useCaching && interval === TimeSeriesIntervals.Intraday) {
      const { Item } = await StorageManager.getSymbolTimeSeries({
        symbol,
      });
      result = {
        data: Item.priceHistory,
      };
      console.log(`Querying ${symbol}`);
      return result;
    }
    switch (interval) {
    case TimeSeriesIntervals.Intraday:
      result = await alpha.data.intraday(symbol, dataLength, dataFormat, '1min');
      break;
    case TimeSeriesIntervals.Daily:
      result = await alpha.data.daily(symbol, dataLength, dataFormat);
      break;
    case TimeSeriesIntervals.Weekly:
    default:
      result = await alpha.data.weekly(symbol, dataFormat);
      break;
    }
    const finalResult = alpha.util.polish(result);
    return finalResult;
  },
  async getWeekly(symbol) {
    return alpha.util.polish(await alpha.data.weekly(symbol, 'compact', 'json', '1min'));
  },
};

export default StockData;
