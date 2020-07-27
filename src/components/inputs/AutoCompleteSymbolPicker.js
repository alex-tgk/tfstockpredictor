import React, { useEffect, useState } from 'react';
import StockData from '../../modules/StockData';
import TextField from '@material-ui/core/TextField';
import CircularProgress from '@material-ui/core/CircularProgress';
import { Autocomplete } from '@material-ui/lab';
import { useObserver } from 'mobx-react-lite';
import SymbolList from '../../../data/SymbolList';

const throttle = (func, limit) => {
  let lastFunc;
  let lastRan;
  return function () {
    const context = this;
    const args = arguments;
    if (!lastRan) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(function () {
        if ((Date.now() - lastRan) >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};

export default function AutoCompleteSymbolPicker({
  value: externalValue,
  setValue: setExternalValue,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [textValue, setTextValue] = useState('');
  const loading = open && options.length === 0;
  const mappedSymbolList = SymbolList.map((x) => ({
    name: x.Name,
    value: x.Symbol,
  }));
  const updateOptions = throttle(async () => {
    if (!textValue) {
      setOptions(mappedSymbolList);
      return;
    }
    const results = await StockData.getSymbols(textValue);
    const { bestMatches } = results;
    const newOptions = Object.keys(bestMatches)
      .map(
        (key) => {
          const symbol = bestMatches[key];
          return {
            name: `${symbol.symbol} - ${symbol.name}`,
            value: symbol.symbol,
          };
        }
      );
    setOptions(newOptions);
  }, 1000);
  useEffect(() => {
    updateOptions();
    return () => {};
  }, [loading, textValue]);

  useEffect(() => {
    if (!open) {
      setOptions([]);
    }
  }, [open]);
  return useObserver(() => (
    <Autocomplete
      id={'symbol'}
      style={{
        width: 300,
      }}
      open={open}
      onOpen={() => {
        setOpen(true);
      }}
      onClose={() => {
        setOpen(false);
      }}
      getOptionSelected={(option, value) => option.value === value.value}
      getOptionLabel={(option) => option.name}
      options={options}
      loading={loading}
      onChange={(e, value) => setExternalValue(value)}
      renderInput={(params) => (
        <TextField
          {...params}
          label={'Symbol'}
          variant={'outlined'}
          value={textValue}
          onChange={(e) => setTextValue(e.target.value)}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <React.Fragment>
                {loading ?
                  <CircularProgress
                    color={'inherit'}
                    size={20}
                  /> : null}
                {params.InputProps.endAdornment}
              </React.Fragment>
            ),
          }}
        />
      )}
    />
  ));
}
