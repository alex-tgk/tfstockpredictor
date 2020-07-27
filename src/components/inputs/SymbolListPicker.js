import React from 'react';
import Grid from '@material-ui/core/Grid';
import AutoCompleteSymbolPicker from './AutoCompleteSymbolPicker';

export default function SymbolListPicker({
  value,
  setValue,
  symbolList,
  token,
}) {
  return (
    <>
      <Grid
        item
        xs={12}
      >
        <AutoCompleteSymbolPicker
          value={value}
          setValue={setValue}
        />
      </Grid>
      <Grid
        item
        xs={12}
        style={{
          minHeight: '100px',
        }}
      >
        {!!symbolList && symbolList.map(token)}
      </Grid>
    </>
  );
}
