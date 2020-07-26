import IntervalSelections from './IntervalSelections';

export class Pages {
  static Home = 'Home';
  static Training = 'Training';
}

export default function CreateGlobalStore() {
  return {
    currentPage: Pages.Training,
    currentTicker: {
      name: 'AAPL',
      value: 'AAPL',
    },
    intervalSetting: IntervalSelections.Intraday,
    tickerGraph: {
      name: 'AAPL',
      value: 'AAPL',
    },
  };
}
