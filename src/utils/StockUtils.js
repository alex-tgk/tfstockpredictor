import { IterableRange, RandomInt } from './MathUtils';
import SymbolList from '../../data/SymbolList';

export function GetRandomSymbol() {
  const randomIndex = RandomInt(SymbolList.length);
  const symbol = SymbolList[randomIndex].Symbol;
  return !symbol.includes('.') && !symbol.includes('-') ? symbol : GetRandomSymbol();
}

/**
 * Returns {n} random symbols from the S&P 500.
 * @param n
 * @returns {(string)[]}
 */
export function GetRandomSymbols(n) {
  return IterableRange(n).map(() => GetRandomSymbol());
}
