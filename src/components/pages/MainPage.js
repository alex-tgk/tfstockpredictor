import TickerLookup from '../forms/TickerLookup';
import React from 'react';
import StockChart from '../stock-chart/StockChart';
import { useObserver } from 'mobx-react-lite';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';

export default function MainPage() {
  const store = useStoreContext();
  return useObserver(() => (
    <>
      <TickerLookup />
      {store.currentTicker &&
        <StockChart
          ticker={store.currentTicker}
          interval={store.intervalSetting}
        />
      }
    </>
  ));
}
