import TickerLookup from '../forms/TickerLookup';
import React, { useState } from 'react';
import StockChart from '../stock-chart/StockChart';
import { useObserver } from 'mobx-react-lite';

export default function MainPage() {
  const [refresh, setRefresh] = useState(false);
  return useObserver(() => (
    <>
      <TickerLookup />
      <StockChart />
    </>
  ));
}
