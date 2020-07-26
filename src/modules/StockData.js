import FinnHub from './FinnHub';
import moment from 'moment';
import alphavantage from 'alphavantage';
import IntervalSelections from '../models/IntervalSelections';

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
    return alpha.util.polish(await alpha.data.intraday(symbol, 'compact', 'json', '1min'));
  },
  getQuote(symbol) {
    return FinnHub.getQuote(symbol);
  },
  async getSymbols(keywords) {
    return alpha.util.polish(await alpha.data.search(keywords));
  },
  async getTimeSeries(symbol, interval) {
    let result;
    switch (interval) {
    case IntervalSelections.Intraday:
      result = await alpha.data.intraday(symbol, 'compact', 'json', '1min');
      break;
    case IntervalSelections.Daily:
      result = await alpha.data.daily(symbol, 'compact', 'json');
      break;
    case IntervalSelections.Weekly:
    default:
      result = await alpha.data.weekly(symbol, 'json');
      break;
    }
    return alpha.util.polish(result);
  },
  async getWeekly(symbol) {
    return alpha.util.polish(await alpha.data.weekly(symbol, 'compact', 'json', '1min'));
  },
};

export default StockData;
