const Symbols  = require('../models/symbols.model');
const SymbolList = require('../../../data/SymbolList');

exports.setup = (req, res) => {
  const stack = SymbolList.map(({ Name, Symbol }) => ({
    name: Name,
    symbol: Symbol,
  }));
  Symbols.bulkCreate(stack).then(
    (data, err) => {
      if (err) {
        res.status(500).send({
          message:
            err.message || 'Some error occurred while creating the entries.',
        });
      } else { res.send(data); }
    }
  );
};

exports.create = (req, res) => {
  if (!req.body) {
    res.status(400).send({
      message: 'Content can not be empty!',
    });
  }
  const tickerSymbol = {
    name: req.body.name,
    symbol: req.body.symbol,
  };

  Symbols.create(tickerSymbol, (err, data) => {
    if (err) {
      res.status(500).send({
        message:
          err.message || 'Some error occurred while creating the TickerSymbol.',
      });
    } else { res.send(data); }
  });
};

exports.findAll = (req, res) => {
  Symbols.findAll().then((data, err) => {
    if (err) {
      res.status(500).send({
        message:
          err.message || 'Some error occurred while retrieving symbols.',
      });
    } else { res.send(data); }
  });
};

exports.findOne = (req, res) => {
  Symbols.findOne({
    where: {
      symbol: req.params.symbol,
    },
  }).then(
    (data, err) => {
      if (err) {
        if (err.kind === 'not_found') {
          res.status(404).send({
            message: `Not found TickerSymbol ${req.params.symbol}.`,
          });
        } else {
          res.status(500).send({
            message: 'Error retrieving TickerSymbol ' + req.params.symbol,
          });
        }
      } else { res.send(data); }
    }
  );
};

exports.deleteAll = (req, res) => {
  Symbols.removeAll().then((data, err) => {
    if (err) {
      res.status(500).send({
        message:
          err.message || 'Some error occurred while removing all TickerSymbols.',
      });
    } else {
      res.send({
        message: 'All TickerSymbols were deleted successfully!',
      });
    }
  });
};
