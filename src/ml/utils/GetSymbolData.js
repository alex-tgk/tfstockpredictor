import StockData from '../../modules/StockData';
import TimeSeriesIntervals from '../../models/TimeSeriesIntervals.ts';
import moment from 'moment';

export default async function GetSymbolData({
  symbols,
  interval = TimeSeriesIntervals.Intraday,
  useCaching = false,
}) {
  const stack = [];
  const pushSymbolToStack = async (symbol) => {
    const data = await StockData.getTimeSeries({
      interval,
      symbol,
      useCaching,
    });
    const dataKeys = Object.keys(data.data);
    const values = dataKeys
      .map((key) => {
        return {
          x: moment(key).valueOf(),
          y: parseFloat(data.data[key].low),
        };
      })
      .reverse();
    stack.push(values);
  };

  await Promise.all(symbols.map((symbol) =>
    pushSymbolToStack(symbol, interval, stack))
  );
  return stack;
}

