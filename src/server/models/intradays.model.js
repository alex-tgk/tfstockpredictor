const db = require('../models/db');
const { DataTypes } = require('sequelize');
const Symbols = require('./symbols.model');

const Intradays = db.define('intraday', {
  afterHours: {
    type: DataTypes.BOOLEAN,
  },
  close: {
    allowNull: false,
    type: DataTypes.DECIMAL,
  },
  date: {
    allowNull: false,
    type: DataTypes.DATEONLY,
  },
  high: {
    allowNull: false,
    type: DataTypes.DECIMAL,
  },
  id: {
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  low: {
    allowNull: false,
    type: DataTypes.DECIMAL,
  },
  open: {
    allowNull: false,
    type: DataTypes.DECIMAL,
  },
  symbol: {
    allowNull: false,
    // This is the column name of the referenced model
    key: 'symbol',
    // This is a reference to another model
    model: Symbols,
    type: DataTypes.STRING,
  },
  time: {
    allowNull: false,
    type: DataTypes.TIME,
  },
  volume: {
    allowNull: false,
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: false,
});

module.exports = Intradays;
