import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import React, { useEffect, useRef, useState } from 'react';
/*import { Line } from 'react-chartjs-2';*/
import StockData from '../../modules/StockData';
import Grid from '@material-ui/core/Grid';
import { useObserver } from 'mobx-react-lite';
import Typography from '@material-ui/core/Typography';
import Chart from './Chart';
import IntervalSelections from '../../models/IntervalSelections';
import moment from 'moment';

export default function StockChart({ ticker, interval }) {
  const [data, setData] = useState();
  const currentSymbol = useRef();
  const currentInterval = useRef();
  const timeFormats = {
    [IntervalSelections.Intraday]: 'H:mm',
    [IntervalSelections.Daily]: 'MMM DD',
    [IntervalSelections.Weekly]: 'MMM DD YY',
  };
  if (currentSymbol.current !== ticker.value || currentInterval.current !== interval) {
    currentSymbol.current = ticker.value;
    currentInterval.current = interval;
    StockData.getTimeSeries({symbol: ticker.value, interval: interval}).then(
      (result) => {
        setData(result);
      }
    );
  }
  return useObserver(() => (
    <Grid
      container
      spacing={6}
      style={{
        marginTop: '25px',
      }}
    >
      <>
        <Grid
          item
          xs={12}
        >
          <Typography
            variant={'h6'}
            component={'h6'}
          >
            {!data ? `Loading ${ticker.value}...` : data.meta.symbol}
          </Typography>
        </Grid>
        <Grid
          item
          xs={12}
        >
          {!!data &&
            <Chart
              title={data.meta.symbol}
              xSeries={Object.keys(data.data).map((key) => moment(key).format(timeFormats[interval]))}
              ySeries={Object.keys(data.data).map((key) => data.data[key])}
            />
          }
        </Grid>
      </>
    </Grid>
  ));
}
