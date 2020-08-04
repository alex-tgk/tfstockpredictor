const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

axios.post(`${process.env.apiUrl}/symbols`, {
  name: 'Apple Inc.',
  symbol: 'AAPL',
}).then((r) => {
  console.log({
    r,
  });

  axios.get(`${process.env.apiUrl}/symbols`).then((data) => {
    console.log({
      data,
    });
  });
});

