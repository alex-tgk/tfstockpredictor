import { IterableRange, RandomInt } from './MathUtils';
import SymbolList from '../../data/SymbolList';

export function GetRandomSymbol(excludeList = []) {
  const symbolList = SymbolList.map((x) => x.Symbol);
  const filteredList = symbolList.filter(
    (symbol) =>
      !excludeList.includes(symbol) &&
      !symbol.includes('.') &&
      !symbol.includes('-')
  );
  const randomIndex = RandomInt(filteredList.length);
  const symbol = filteredList[randomIndex];
  return symbol;
}

/**
 * Returns {n} random symbols from the S&P 500.
 * @param n
 * @param excludeList
 * @returns {(string)[]}
 */
export function GetRandomSymbols(n, excludeList = []) {
  return IterableRange(n).map(() => {
    return GetRandomSymbol(excludeList);
  });
}
