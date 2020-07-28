import IntervalSelections from './IntervalSelections';
import { ColorPallets, Pallets } from './ColorPalletes';

export class Pages {
  static Home = 'Home';
  static Training = 'Training';
  static Data = 'Data';
}

export default function CreateGlobalStore() {
  return {
    colors: Pallets[ColorPallets.CoolPurple],
    currentPage: null,
    currentTicker: {
      name: 'AAPL',
      value: 'AAPL',
    },
    intervalSetting: IntervalSelections.Intraday,
    setPage(page) {
      this.currentPage = page;
      sessionStorage.setItem('currentPage', page);
    },
  };
}
