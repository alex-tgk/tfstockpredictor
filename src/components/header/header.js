import React from 'react';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { Pages } from '../../modules/CreateGlobalStore';
import styled from 'styled-components';

export default function Header({ ...props }) {
  const state = useStoreContext();
  return (
    <AppBar
      position={'relative'}
      color={'default'}
      {...props}
    >
      <Toolbar>
        <ButtonContainer>
          <Typography
            variant={'h6'}
            color={'inherit'}
            noWrap
            style={{
              marginRight: '15px',
            }}
          >
            TensorFlow Stock Trainer
          </Typography>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={() => state.setPage(Pages.Home)}
            style={{
              marginRight: '15px',
            }}
          >
            Home
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={() => state.setPage(Pages.Training)}
            style={{
              marginRight: '15px',
            }}
          >
            Training
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={() => state.setPage(Pages.Data)}
            style={{
              marginRight: '15px',
            }}
          >
            Data
          </Button>
        </ButtonContainer>
      </Toolbar>
    </AppBar>
  );
}

const ButtonContainer = styled.div`
  display: flex;
  flex-wrap: nowrap;
  flex-direction: row;
  align-items: flex-start;
  justify-content: flex-start;
`;
