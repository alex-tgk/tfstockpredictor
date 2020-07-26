import FinnHub from './FinnHub';
import moment from 'moment';
import alphavantage from 'alphavantage';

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
};

export default StockData;
