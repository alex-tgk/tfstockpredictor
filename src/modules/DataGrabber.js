import StockData from './StockData';

/**
 * Fetches price history for list of symbols.
 * Includes {open,close,low,high,volume}
 * @param symbols
 * @param interval
 * @param cache
 * @returns {Promise<unknown[]>}
 */
export const BatchFetchPriceHistory = ({
  symbols,
  interval,
  cache = true,
}) => Promise.all(symbols.map(FetchPriceHistory));

/**
 * Fetches price history for symbol.
 * Includes {open,close,low,high,volume}
 * @param interval
 * @param symbol
 * @param cache
 * @returns {Promise<unknown[]>}
 */
async function FetchPriceHistory({
  symbol,
  interval,
  cache = true,
}) {
  const { data } = await StockData.getTimeSeries({
    interval,
    symbol,
    useCaching: cache,
  });
  return Object.values(data).reverse();
}
