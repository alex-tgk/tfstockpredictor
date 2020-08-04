import Stock from './Stock';
import IFactory from './IFactory';

class StockFactory implements IFactory<Stock> {
  create(symbol: StockSymbol): Stock {
    return new Stock(symbol);
  }

  public static get Instance(): IFactory<Stock> {
    return new StockFactory();
  }
}

export default StockFactory;
