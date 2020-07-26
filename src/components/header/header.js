import React from 'react';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';

export default function Header({ ...props }) {
  return (
    <AppBar
      position={'relative'}
      color={'default'}
      {...props}
    >
      <Toolbar>
        <Typography
          variant={'h6'}
          color={'inherit'}
          noWrap
        >
          Stonks
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
