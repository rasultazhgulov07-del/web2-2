const errorBody = require('../utils/errorBody');

// Express recognises an error handler by its four arguments, so next must stay in the list.
function errorHandler(err, req, res, next) {
  // Part of the response is already sent: let Express close the connection.
  if (res.headersSent) return next(err);

  // This type is set by express.json() when it cannot parse the body.
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json(errorBody(400, 'Invalid JSON in request body'));
  }

  console.error(`Request ${req.id} failed:`, err);
  res.status(500).json(errorBody(500, 'Internal server error', { requestId: req.id }));
}

module.exports = errorHandler;
