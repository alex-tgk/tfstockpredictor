import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { useObserver } from 'mobx-react-lite';
import React, { useCallback, useEffect, useState } from 'react';
import Chip from '@material-ui/core/Chip';
import * as _ from 'lodash';
import SymbolListPicker, { useSymbolListPicker } from '../inputs/SymbolListPicker';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import { IterableRange } from '../../utils/MathUtils';
import { GetRandomSymbol } from '../../utils/StockUtils';
import StorageManager from '../../modules/StorageManager';
import TimeSeriesIntervals from '../../models/TimeSeriesIntervals.ts';
import Dropdown from '../inputs/Dropdown';
import Typography from '@material-ui/core/Typography';
import SymbolList from '../../../data/SymbolList';
import { NativeSleep } from '../../utils/TimingUtils';
import { debounce } from 'lodash';

export default function DataPage() {
  const store = useStoreContext();
  const [selectedStock, setSelectedStock] = useState();
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [selectedInterval, setSelectedInterval] = useState(TimeSeriesIntervals.Intraday);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState([]);
  useSymbolListPicker(selectedStock, selectedStocks, setSelectedStocks);
  const updateLog = (val) => {
    setLog([...log, val]);
  };
  /**
   * Clear Symbols
   */
  const clearSymbols = () => {
    setSelectedStocks([]);
  };
  /**
   * Randomized Fill
   */
  const randomizedFill = () => {
    const remainingDataItems = IterableRange(30);
    const stack = [];
    remainingDataItems.map((x) => stack.push(GetRandomSymbol(selectedStocks)));
    setSelectedStocks([...selectedStocks, ...stack]);
  };
  /**
   * Store Data
   */
  const storeData = () => {
    setLoading(true);
    StorageManager.batchUploadSymbolData({
      symbolList: selectedStocks,
    }).then(
      (r) => {
        console.log({
          dbResponse: r,
        });
        setLoading(false);
      }
    );
  };
  /**
   * Get Data
   */
  const getData = () => {
    setLoading(true);
    StorageManager.batchGetSymbolTimeSeries({
      interval: selectedInterval,
      symbolList: selectedStocks,
    }).then(
      (r) => {
        console.log({
          dbResponse: r,
        });
        setLoading(false);
      }
    );
  };
  /**
   * Full Run
   */
  const fullRun = async () => {
    setLoading(true);
    for (let i = 0; i < SymbolList.length; i++) {
      const symbol = SymbolList[i];
      if (symbol.Symbol.includes('.') || symbol.Symbol.includes('-')) {
        continue;
      }
      await StorageManager.uploadSymbolData({
        interval: selectedInterval,
        symbol: symbol.Symbol,
      }).then(() => {
        console.log(`Done processing ${symbol.Symbol} - ${symbol.Name}`);
      });
      updateLog(`${symbol.Symbol} - ${symbol.Name}`);
    }
    setLoading(false);
  };
  const intervalOptions = Object.keys(TimeSeriesIntervals).map((key) => ({
    label: TimeSeriesIntervals[key],
    value: TimeSeriesIntervals[key],
  }));
  return useObserver(() => (
    <>
      <Grid
        container
        spacing={3}
      >
        <Grid
          item
          xs={12}
        >
          <Dropdown
            id={'model-dropdown'}
            label={'Interval'}
            value={selectedInterval}
            setValue={(e) => setSelectedInterval(e.target.value)}
            items={intervalOptions}
          />
        </Grid>
        <SymbolListPicker
          value={selectedStock}
          setValue={(val) => setSelectedStock(val)}
          symbolList={selectedStocks}
          token={(symbol, index) => (
            <Chip
              key={`symbol-${index}`}
              variant={'outlined'}
              label={symbol}
              onDelete={() => setSelectedStocks(_.without(selectedStocks, symbol))}
            />
          )}
        />
        <Grid item>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={clearSymbols}
            style={{
              marginRight: '15px',
            }}
          >
            Clear
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={randomizedFill}
            style={{
              marginRight: '15px',
            }}
          >
            Randomized Fill
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={storeData}
            style={{
              marginRight: '15px',
            }}
            disabled={loading}
          >
            Store Data
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={getData}
            style={{
              marginRight: '15px',
            }}
            disabled={loading}
          >
            Get Data
          </Button>
          <Button
            variant={'contained'}
            color={'primary'}
            onClick={fullRun}
            style={{
              marginRight: '15px',
            }}
            disabled={loading}
          >
            Full Run
          </Button>
        </Grid>
        <Grid
          item
          xs={12}
        >
          {log && log.map(
            (item, index) => (
              <Typography
                key={`data-page-log-item-${index}`}
                gutterBottom
              >
                {item}
              </Typography>
            )
          )
          }
        </Grid>
      </Grid>
    </>
  ));
}
