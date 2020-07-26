import moment from 'moment';

const FinnHub = {
  async _fetchData(url, data = {}) {
    const response = await fetch(url, {
      body: JSON.stringify(data),
      cache: 'no-cache',
      credentials: 'same-origin',
      headers: {
        'X-Finnhub-Token': process.env.tickerApiKey,
      },
      method: 'GET',
      mode: 'cors',
    });
    return await response.json();
  },
  endpoints: {
    candles: 'https://finnhub.io/api/v1/stock/tick?/stock/candle?symbol=AAPL&resolution=1&from=1572651390&to=1572910590',
    quote: 'https://finnhub.io/api/v1/quote?',
    tick: 'https://finnhub.io/api/v1/stock/tick?',
  },
  /**
   * Gets candle data for the given symbol for {from} until {to}.
   * Defaults to last day.
   * @param symbol
   * @param resolution
   * @param from
   * @param to
   * @returns {Promise<*>}
   */
  getCandleData({
    symbol,
    resolution = 1,
    from = new moment().add(-1, 'days').valueOf(),
    to = new moment().valueOf(),
  }) {
    return this._fetchData(this.endpoints.candles, {
      from,
      resolution,
      symbol,
      to,
    });
  },
  /**
   * Gets current quoted price for the given {symbol}.
   * @param symbol
   * @returns {Promise<*>}
   */
  getQuote({ symbol }) {
    return this._fetchData(this.endpoints.quote, {
      symbol,
    });
  },
  /**
   * Gets tick data for the given symbol on {date};
   * @param date
   * @param symbol
   * @returns {Promise<*>}
   */
  getTickData({
    date,
    symbol,
  }) {
    return this._fetchData(this.endpoints.tick, {
      date,
      symbol,
    });
  },
};

export default FinnHub;

