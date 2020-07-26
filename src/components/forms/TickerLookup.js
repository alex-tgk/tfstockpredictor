import React, { useEffect, useState } from 'react';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { useObserver } from 'mobx-react-lite';
import AutoCompleteSymbolPicker from '../inputs/AutoCompleteSymbolPicker';
import Button from '@material-ui/core/Button';
import styled from 'styled-components';
import Grid from '@material-ui/core/Grid';

export default function TickerLookup({
  className,
  ...props
}) {
  const state = useStoreContext();
  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    state.tickerGraph = state.currentTicker;
    console.log(JSON.stringify(state));
  };
  return useObserver(() => (
    <Form onSubmit={handleSubmit}>
      <Grid
        container
        spacing={3}
      >
        <Grid
          item
          xs={12}
        >
          <AutoCompleteSymbolPicker
            label={'Symbol'}
            value={state.currentTicker}
            setValue={(val) => { state.currentTicker = val; }}
          />
        </Grid>
        <Grid
          item
          xs={12}
        >
          <Button
            variant={'contained'}
            color={'primary'}
            type={'submit'}
          >
            Refresh
          </Button>
        </Grid>
        {/**/}
      </Grid>
    </Form>
  ));
}

const Form = styled.form``;
