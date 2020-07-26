import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import React, { useEffect, useRef, useState } from 'react';
/*import { Line } from 'react-chartjs-2';*/
import StockData from '../../modules/StockData';
import Grid from '@material-ui/core/Grid';
import { useObserver } from 'mobx-react-lite';
import Typography from '@material-ui/core/Typography';
import moment from 'moment';
/*import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';*/
import ApexCharts from 'apexcharts';
import Chart from './Chart';

export default function StockChart() {
  const symbolRef = useRef();
  const [data, setData] = useState(null);
  const state = useStoreContext();

  const update = (response) => {
    console.log({
      response,
    });
    setData(response);
  };

  useEffect(() => {
    //TODO: Make not update all the damned time
    if (!state.tickerGraph) { return; }
    if (!state.tickerGraph.value) { return; }
    symbolRef.current = state.tickerGraph;
    StockData.getTimeSeries(state.currentTicker.value, state.intervalSetting).then(update);
    return () => {};
  }, [state.tickerGraph, state.intervalSetting]);
  const lineOptions = {
    backgroundColor: 'rgba(75,192,192,0.4)',
    borderCapStyle: 'butt',
    borderColor: 'rgba(75,192,192,1)',
    borderDash: [],
    borderDashOffset: 0.0,
    borderJoinStyle: 'miter',
    fill: false,
    lineTension: 0.1,
    pointBackgroundColor: '#fff',
    pointBorderColor: 'rgba(75,192,192,1)',
    pointBorderWidth: 1,
    pointHitRadius: 10,
    pointHoverBackgroundColor: 'rgba(75,192,192,1)',
    pointHoverBorderColor: 'rgba(220,220,220,1)',
    pointHoverBorderWidth: 2,
    pointHoverRadius: 5,
    pointRadius: 1,
  };
  return useObserver(() => (
    <Grid
      container
      spacing={6}
      style={{
        marginTop: '25px',
      }}
    >
      {!!state.tickerGraph && !!data &&
        <>
          <Grid
            item
            xs={12}
          >
            <Typography
              variant={'h6'}
              component={'h6'}
            >
              {data.meta.symbol}
            </Typography>
          </Grid>
          <Grid
            item
            xs={12}
          >
            <Chart data={data} />
          </Grid>
        </>
      }
      {!data &&
        <Grid
          item
          xs={12}
        >
          <Typography
            variant={'h4'}
            component={'h4'}
          >
            A stock must be selected.
          </Typography>
        </Grid>
      }
    </Grid>
  ), []);
}
