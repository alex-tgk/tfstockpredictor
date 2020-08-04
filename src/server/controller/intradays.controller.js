const sleep = require('sleep');
const moment = require('moment');
const { Op } = require('sequelize');
const Intradays = require('../models/intradays.model');
const SymbolList = require('../../../data/SymbolList');

const alpha = require('alphavantage')({
  key: process.env.alphaVantageApiKey,
});

const allSymbols = SymbolList.map((x) => x.Symbol);

function fetchAndStoreStockPriceHistory(symbolIndex = 0) {
  if (symbolIndex >= allSymbols.length) {
    return;
  }
  const symbol = allSymbols[symbolIndex];
  if (!symbol || symbol.includes('.') || symbol.includes('-')) {
    fetchAndStoreStockPriceHistory(symbolIndex + 1);
  }
  try {
    alpha.data.intraday(symbol, 'full', 'json', '1min').then((data, err) => {
      if (err) {
        console.log(err);
      }
      const priceHistory = alpha.util.polish(data).data;
      const newEntries = Object.keys(priceHistory).map((key) => {
        const {
          open, high, low, close, volume,
        } = priceHistory[key];
        const datetime = new Date(key);
        return {
          close,
          date: datetime,
          high,
          low,
          open,
          symbol,
          time: datetime,
          volume,
        };
      });
      Intradays.bulkCreate(newEntries).then(() => {
        fetchAndStoreStockPriceHistory(symbolIndex + 1);
      });
    }
    );
  } catch (err) {
    console.log(err);
  }
}

exports.scrape = (req, res) => {
  fetchAndStoreStockPriceHistory();
};

exports.create = (req, res) => {
  try {
    if (!req.body) {
      res.status(400).send({
        message: 'Content can not be empty!',
      });
    }

    const intraday = {
      close: req.body.close,
      date: req.body.date,
      high: req.body.high,
      low: req.body.low,
      open: req.body.open,
      symbol: req.body.symbol,
      time: req.body.time,
      volume: req.body.volume,
    };

    Intradays.create(intraday).then(
      (data, err) => {
        if (err) {
          res.status(500).send({
            message:
              err.message || 'Some error occurred while creating the entry.',
          });
        } else {
          res.send(data);
        }
      }
    );
  } catch (err) {
    res.status(500).send({
      message:
        err.message || 'Some error occurred while creating the entry.',
    });
  }
};

exports.find = (req, res) => {
  try {
    const {
      symbol, from, to, includeAfterHours,
    } = req.query;
    const query = {
      afterHours: includeAfterHours,
      symbol,
    };
    const datePart = {};
    if (from) {
      datePart[Op.gte] = from && new Date(from);
    }
    if (to) {
      datePart[Op.lte] = from && new Date(to);
    }
    if (from || to) {
      query.date = datePart;
    }
    Intradays.findAll({
      where: query,
    }).then((data, err) => {
      if (err) {
        res.status(500).send({
          message:
            err.message || 'Some error occurred while retrieving entries.',
        });
      } else {
        res.send(data);
      }
    });
  } catch (err) {
    res.status(500).send({
      message:
        err.message || 'Some error occurred while retrieving entries.',
    });
  }
};

exports.deleteAll = (req, res) => {
  try {
    Intradays.removeAll().then((data, err) => {
      if (err) {
        res.status(500).send({
          message:
            err.message || 'Some error occurred while removing all entries.',
        });
      } else {
        res.send({
          message: 'All entries were deleted successfully!',
        });
      }
    });
  } catch (err) {
    res.status(500).send({
      message:
        err.message || 'Some error occurred while retrieving entries.',
    });
  }
};

