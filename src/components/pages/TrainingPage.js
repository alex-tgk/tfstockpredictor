import React from 'react';
import Box from '@material-ui/core/Box';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import { useLocalStore, useObserver } from 'mobx-react-lite';
import Card from '@material-ui/core/Card';
import Typography from '@material-ui/core/Typography';
import Stock from '../../models/Stock';

export default function TrainingPage() {
  const state = useLocalStore(() => ({
    log(val) {
      this.logHistory.push(val);
    },
    logHistory: [],
  }));
  const pullData = () => {
    const stock = new Stock('AAPL');
    console.time('Populate History');
    stock.sync().then(() => console.log({
      stock: stock.asNormalizedTimeSeries(),
    }));
  };
  return useObserver(() =>
    (
      <Box>
        <Grid container>
          <Grid
            item
            xs={12}
          >
            <Button
              onClick={pullData}
              variant={'contained'}
              color={'primary'}
            >
              Pull Data
            </Button>
          </Grid>
          <Grid
            item
            xs={12}
          >
            <Card>
              {state.logHistory &&
                state.logHistory.map(
                  (item, index) => (
                    <Typography
                      key={`log-item-${index}`}
                      gutterBottom
                    >
                      <pre>
                        {item}
                      </pre>
                    </Typography>
                  )
                )
              }
            </Card>
          </Grid>
        </Grid>
      </Box>
    ),
  );
}
