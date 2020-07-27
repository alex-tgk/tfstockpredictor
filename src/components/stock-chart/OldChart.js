import React from 'react';
import moment from 'moment';
import { Line } from 'react-chartjs-2';

export default function Chart({ data }) {
  const priceValues = Object.keys(data.data).map((key) => data.data[key].low).reverse();
  const dateValues = Object.keys(data.data).map((key) => moment(key).format('HH:mm')).reverse();
  const lineOptions = {
    backgroundColor: 'rgba(75,192,192,0.4)',
    borderCapStyle: 'butt',
    borderColor: 'rgba(75,192,192,1)',
    borderDash: [],
    borderDashOffset: 0.0,
    borderJoinStyle: 'miter',
    fill: false,
    lineTension: 0.1,
    pointBackgroundColor: '#fff',
    pointBorderColor: 'rgba(75,192,192,1)',
    pointBorderWidth: 1,
    pointHitRadius: 10,
    pointHoverBackgroundColor: 'rgba(75,192,192,1)',
    pointHoverBorderColor: 'rgba(220,220,220,1)',
    pointHoverBorderWidth: 2,
    pointHoverRadius: 5,
    pointRadius: 1,
  };
  return (
    <Line
      data={{
        datasets: [
          {
            ...lineOptions,
            data: priceValues,
            label: 'low',
          },
        ],
        labels: dateValues,
      }}
      width={100}
      height={250}
      options={{
        maintainAspectRatio: false,
      }}
    />
  );
}
