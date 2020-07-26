
export class Pages {
  static Home = 'Home';
}

export default function CreateGlobalStore() {
  return {
    currentPage: Pages.Home,
    currentTicker: {},
    tickerGraph: {},
  };
}
