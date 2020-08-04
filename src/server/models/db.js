const { Sequelize } = require('sequelize');

const db = new Sequelize({
  database: process.env.RDS_DATABASE,
  define: {
    freezeTableName: true,
  },
  dialect: 'mariadb',
  dialectOptions: {
    'timezone': 'Etc/GMT0',
  },
  host: process.env.RDS_HOSTNAME,
  password: process.env.RDS_PASSWORD,
  port: process.env.RDS_PORT,
  username: process.env.RDS_USERNAME,
});

db.authenticate().then(
  () => {
    console.log('Connection has been established successfully.');
  },
  (err) => {
    console.error('Unable to connect to the database:', err);
  }
);

module.exports = db;
