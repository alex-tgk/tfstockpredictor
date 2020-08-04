import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { GeneralizeDataSet, GetDims } from '../../utils/DataUtils';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { GetMinMax } from '../../utils/MathUtils';

export default function Chart({
  title = 'Chart',
  xSeries,
  ySeries,
  chartVolume = false,
}) {
  const store = useStoreContext();
  const dataSeries = GeneralizeDataSet(xSeries, ySeries).reverse();
  const seriesCount = GetDims(dataSeries, 2);
  const { min, max } = GetMinMax(ySeries);
  const names = [
    'open',
    'high',
    'low',
    'close',
  ];
  return (
    <div>
      <LineChart
        width={600}
        height={300}
        data={dataSeries}
        margin={{
          bottom: 5,
          left: 20,
          right: 30,
          top: 5,
        }}
      >
        <XAxis
          dataKey="x"
          tick={{
            fill: '#fafafa',
          }}
        />
        <YAxis
          type="number"
          domain={[min, max]}
          tick={{
            fill: '#fafafa',
          }}
        />
        <CartesianGrid
          stroke={'#5E6472'}
          strokeDasharray="3 3"
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#242423',
          }}
        />
        <Legend />
        {seriesCount.map((index) =>
          (
            <Line
              animate={false}
              dot={false}
              key={index}
              name={names[index]}
              type={'monotone'}
              dataKey={`y${index}`}
              stroke={store.colors[index]}
            />
          )
        )}
      </LineChart>
    </div>
  );
}
