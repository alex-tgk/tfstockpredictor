import React from 'react';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { Pages } from '../../models/CreateGlobalStore';

export default function Header({ ...props }) {
  const state = useStoreContext();
  return (
    <AppBar
      position={'relative'}
      color={'default'}
      {...props}
    >
      <Toolbar>
        <Grid
          container
          spacing={3}
        >
          <Grid
            item
            xs={2}
          >
            <Typography
              variant={'h6'}
              color={'inherit'}
              noWrap
            >
              Stonks
            </Typography>
          </Grid>
          <Grid
            item
            xs={2}
          >
            <Button
              variant={'contained'}
              color={'primary'}
              onClick={() => state.currentPage = Pages.Home}
              style={{
                marginRight: '15px',
              }}
            >
              Home
            </Button>
            <Button
              variant={'contained'}
              color={'primary'}
              onClick={() => state.currentPage = Pages.Training}
            >
              Training
            </Button>
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}
