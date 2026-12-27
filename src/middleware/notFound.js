const errorBody = require('../utils/errorBody');

function notFound(req, res) {
  res.status(404).json(errorBody(404, 'Not found'));
}

module.exports = notFound;
