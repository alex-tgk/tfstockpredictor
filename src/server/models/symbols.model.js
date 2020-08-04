const db = require('../models/db');
const { DataTypes } = require('sequelize');

const Symbols = db.define('symbols', {
  name: {
    allowNull: false,
    type: DataTypes.STRING,
  },
  symbol: {
    allowNull: false,
    primaryKey: true,
    type: DataTypes.STRING,
    unique: true,
  },
}, {
  timestamps: false,
});

module.exports = Symbols;
