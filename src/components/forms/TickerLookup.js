import React, { useEffect, useState } from 'react';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { useObserver } from 'mobx-react-lite';
import AutoCompleteSymbolPicker from '../inputs/AutoCompleteSymbolPicker';
import Button from '@material-ui/core/Button';
import styled from 'styled-components';
import Grid from '@material-ui/core/Grid';
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import Select from '@material-ui/core/Select';
import IntervalSelections from '../../models/IntervalSelections';

export default function TickerLookup({
  className,
  ...props
}) {
  const state = useStoreContext();
  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    state.tickerGraph = state.currentTicker;
  };
  return useObserver(() => (
    <Form onSubmit={handleSubmit}>
      <Grid
        container
        spacing={3}
      >
        <Grid
          item
          xs={5}
        >
          <AutoCompleteSymbolPicker
            label={'Symbol'}
            value={state.currentTicker}
            setValue={(val) => { state.currentTicker = val; }}
          />
        </Grid>
        <Grid
          item
          xs={5}
        >
          <FormControl>
            <InputLabel>Interval</InputLabel>
            <Select
              native
              value={state.intervalSetting}
              onChange={(e) => state.intervalSetting = e.target.value}
              inputProps={{
                id: 'interval-selection',
                name: 'interval',
              }}
            >
              <option value={IntervalSelections.Intraday}>Intraday</option>
              <option value={IntervalSelections.Daily}>Daily</option>
              <option value={IntervalSelections.Weekly}>Weekly</option>
            </Select>
          </FormControl>
        </Grid>
        <Grid
          item
          xs={2}
        />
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
