import Genesis from './Genesis';
import Exodus from './Exodus';

export const StockTrainingModels = {
  Exodus: 'Exodus',
  Genesis: 'Genesis',
  Wrath: 'Wrath',
};

export default async function RunStockModelTrainer({
  model,
  symbolList,
  logFn,
  iterations,
  interval,
  ...props
}) {
  switch (model) {
  case StockTrainingModels.Genesis:
    return Genesis({
      interval,
      iterations,
      logFn,
      symbols: symbolList,
    });
  case StockTrainingModels.Exodus:
    return Exodus({
      interval,
      iterations,
      logFn,
      symbols: symbolList,
    });
  default:
    alert('A training model must be chosen.');
    break;
  }
}
