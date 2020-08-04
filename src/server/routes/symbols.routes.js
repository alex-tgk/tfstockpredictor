module.exports = (app) => {
  const symbols = require('../controller/symbols.controller');
  app.post('/symbols', symbols.create);
  app.get('/symbols', symbols.findAll);
  app.get('/symbols/:symbolId', symbols.findOne);
  app.delete('/symbols', symbols.deleteAll);
  app.get('/symbolSetup', symbols.setup);
};
