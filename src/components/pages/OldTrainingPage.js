import React, { useCallback, useEffect, useState } from 'react';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import Chip from '@material-ui/core/Chip';
import Grid from '@material-ui/core/Grid';
import * as _ from 'lodash';
import { IterableRange } from '../../utils/MathUtils';
import { GetRandomSymbol } from '../../utils/StockUtils';
import RunStockModelTrainer, { StockTrainingModels } from '../../ml/stock-trainers/ModelRunner';
import SymbolListPicker from '../inputs/SymbolListPicker';
import Dropdown from '../inputs/Dropdown';
import * as tfvis from '@tensorflow/tfjs-vis';
import Slider from '@material-ui/core/Slider';
import Typography from '@material-ui/core/Typography';
import TimeSeriesIntervals from '../../models/TimeSeriesIntervals.ts';

export default function OldTrainingPage() {
  const [selectedModel, setSelectedModel] = useState();
  const [selectedStock, setSelectedStock] = useState();
  const [selectedInterval, setSelectedInterval] = useState(TimeSeriesIntervals.Intraday);
  const [batchSize, setBatchSize] = useState(5);
  const [iterations, setIterations] = useState(50);
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState([]);
  const updateLog = useCallback((val) => {
    setLog([...log, val]);
  }, [log]);
  /**
   * Stock Selector Logic
   */
  useEffect(() => {
    if (!selectedStock) { return; }
    if (!selectedStocks.includes(selectedStock.value)) {
      setSelectedStocks([...selectedStocks, selectedStock.value]);
    }
    return () => {};
  }, [selectedStock, selectedStocks]);
  /**
   * Start Training
   */
  const startTraining = () => {
    setLoading(true);
    try {
      RunStockModelTrainer({
        interval: selectedInterval,
        iterations,
        logFn: updateLog,
        model: StockTrainingModels.Genesis,
        symbolList: selectedStocks,
      }).then((r) => setLoading(false));
    } catch {
      setLoading(false);
    }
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
    const remainingDataItems = IterableRange(batchSize - selectedStocks.length);
    const stack = [];
    remainingDataItems.map((x) => stack.push(GetRandomSymbol(selectedStocks)));
    setSelectedStocks([...selectedStocks, ...stack]);
  };
  const trainingModels = Object.keys(StockTrainingModels).map((key) => ({
    label: StockTrainingModels[key],
    value: StockTrainingModels[key],
  }));
  const intervalOptions = Object.keys(TimeSeriesIntervals).map((key) => ({
    label: TimeSeriesIntervals[key],
    value: TimeSeriesIntervals[key],
  }));

  return (
    <Grid
      container
      spacing={5}
    >
      <Grid
        item
        xs={12}
      >
        <Dropdown
          id={'model-dropdown'}
          label={'Training Model'}
          value={selectedModel}
          setValue={(e) => setSelectedModel(e.target.value)}
          items={trainingModels}
        />
      </Grid>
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
      <Grid
        item
        xs={12}
      >
        <Typography gutterBottom>
          Batch Size - {batchSize}
        </Typography>
        <Slider
          valueLabelDisplay={'auto'}
          step={5}
          marks
          min={5}
          max={450}
          value={batchSize}
          onChange={(e, value) => setBatchSize(value)}
          style={{
            maxWidth: '300px',
          }}
        />
      </Grid>
      <Grid
        item
        xs={12}
      >
        <Typography gutterBottom>
          Iterations - {iterations}
        </Typography>
        <Slider
          valueLabelDisplay={'auto'}
          step={5}
          marks
          min={5}
          max={450}
          value={iterations}
          onChange={(e, value) => setIterations(value)}
          style={{
            maxWidth: '300px',
          }}
        />
      </Grid>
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
          onClick={startTraining}
          disabled={!!loading || !selectedStocks.length}
        >
          Start Training
        </Button>
      </Grid>
      {loading &&
      <Grid
        item
        xs={12}
      >
        <Typography>
          Training...
        </Typography>
        <CircularProgress
          color={'inherit'}
          size={20}
        />
      </Grid>
      }
      {!!log &&
        log.map((entry, index) => (
          <Typography
            key={`entry-${index}`}
            gutterBottom
          >
            {entry}
          </Typography>
        ))
      }
    </Grid>
  );
}
