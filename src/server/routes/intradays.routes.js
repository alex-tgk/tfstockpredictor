module.exports = (app) => {
  const intradays = require('../controller/intradays.controller');
  app.get('/scrape', intradays.scrape);
  app.post('/intraday', intradays.create);
  app.get('/intraday', intradays.find);
  app.delete('/intraday', intradays.deleteAll);
};
