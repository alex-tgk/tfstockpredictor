import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import React, { useEffect, useRef, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import StockData from '../../modules/StockData';
import Grid from '@material-ui/core/Grid';
import { useObserver } from 'mobx-react-lite';

export default function StockChart() {
  const symbolRef = useRef();
  const [data, setData] = useState(null);
  const state = useStoreContext();

  const update = (response) => {
    console.log({
      response,
    });
    /*setData(response);*/
  };

  useEffect(() => {
    //TODO: Make not update all the damned time
    if (!state.tickerGraph) { return; }
    if (!state.tickerGraph.value) { return; }
    symbolRef.current = state.tickerGraph;
    StockData.getIntraday(state.currentTicker.value).then(update);
    return () => {};
  });
  return useObserver(() => (
    <Grid
      container
      spacing={3}
    >
      {!!data && !!data.length &&
        <>
          {/*<Bar
            data={data}
            width={100}
            height={50}
            options={{
              maintainAspectRatio: false,
            }}
            />*/}
        </>
      }*/}
      {!data &&
        <Grid
          item
          xs={12}
        >
          {JSON.stringify(state)}
          A stock must be selected.
        </Grid>
      }
    </Grid>
  ), []);
}
