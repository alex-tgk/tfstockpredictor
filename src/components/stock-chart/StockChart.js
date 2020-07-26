import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import React, { useEffect, useRef, useState } from 'react';
import { Line } from 'react-chartjs-2';
import StockData from '../../modules/StockData';
import Grid from '@material-ui/core/Grid';
import { useObserver } from 'mobx-react-lite';
import Typography from '@material-ui/core/Typography';
import moment from 'moment';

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
    StockData.getIntraday(state.currentTicker.value).then(update);
    return () => {};
  }, [state.tickerGraph]);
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
            <Line
              data={{
                datasets: [
                  {
                    backgroundColor: 'rgba(75,192,192,0.4)',
                    borderCapStyle: 'butt',
                    borderColor: 'rgba(75,192,192,1)',
                    borderDash: [],
                    borderDashOffset: 0.0,
                    borderJoinStyle: 'miter',
                    data: Object.keys(data.data).map((key) => {
                      return data.data[key].open;
                    }),
                    fill: true,
                    label: data.meta.symbol,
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
                  },
                ],
                labels: Object.keys(data.data).map((key) => moment(key).format('MMM Do')),
              }}
              width={100}
              height={250}
              options={{
                maintainAspectRatio: false,
              }}
            />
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
