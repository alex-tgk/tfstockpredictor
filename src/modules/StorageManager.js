import AWS from 'aws-sdk';
import TimeSeriesIntervals from '../models/TimeSeriesIntervals.ts';
import StockData from './StockData';

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  endpoint: 'https://dynamodb.us-east-2.amazonaws.com',
  region: 'us-east-2',
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const docClient = new AWS.DynamoDB.DocumentClient();

const Tables = {
  IntradailySymbolHistoryTable: 'IntradailySymbolHistory',
};

export default {
  async addEntry(params) {
    if (!params.Item || !params.TableName) {
      console.error('An object and table name must be included to add an entry to DynamoDB.');
      return;
    }
    return docClient.put(params).promise();
  },
  async addSymbolIntraday({ symbol: Symbol, priceHistory }) {
    const params = {
      Item: {
        Symbol,
        priceHistory,
      },
      TableName: Tables.IntradailySymbolHistoryTable,
    };
    return this.addEntry(params);
  },
  async batchGetSymbolTimeSeries({ symbolList, interval = TimeSeriesIntervals.Intraday }) {
    return await Promise.all(symbolList.map((symbol) => this.getSymbolTimeSeries({
      interval,
      symbol,
    })));
  },
  async batchUploadSymbolData({ symbolList, interval = TimeSeriesIntervals.Intraday }) {
    if (interval !== TimeSeriesIntervals.Intraday) {
      console.error('Only intraday intervals are supported for now.');
    }
    const symbolData = await Promise.all(
      symbolList.map(async (symbol) => {
        return StockData.getTimeSeries({
          dataLength: 'compact',
          interval,
          symbol,
          useCaching: false,
        });
      }));
    const responses = symbolData.map((symbol) => {
      return this.addSymbolIntraday({
        priceHistory: symbol.data,
        symbol: symbol.meta.symbol,
      });
    });
    return Promise.all(responses);
  },
  async getEntry({ Key, TableName }) {
    if (!Key) {
      console.error('A valid key must be provided.');
    }
    const params = {
      Key,
      TableName,
    };
    return docClient.get(params).promise();
  },
  async getSymbolTimeSeries({ symbol: Symbol, interval = TimeSeriesIntervals.Intraday }) {
    const intervalTables = {
      [TimeSeriesIntervals.Intraday]: Tables.IntradailySymbolHistoryTable,
    };
    return this.getEntry({
      Key: {
        Symbol,
      },
      TableName: intervalTables[interval],
    });
  },
  async uploadSymbolData({ symbol, interval = TimeSeriesIntervals.Intraday }) {
    if (interval !== TimeSeriesIntervals.Intraday) {
      console.error('Only intraday intervals are supported for now.');
    }
    const symbolData = await StockData.getTimeSeries({
      dataLength: 'compact',
      interval,
      symbol,
      useCaching: false,
    });
    return await this.addSymbolIntraday({
      priceHistory: symbolData.data,
      symbol,
    });
  },
};
