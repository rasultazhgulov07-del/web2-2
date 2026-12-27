const errorBody = require('../utils/errorBody');

// Builds a middleware from any model's validator: (body, options) => array of problems.
function validate(validator, options) {
  return (req, res, next) => {
    const details = validator(req.body, options);
    if (details.length > 0) {
      return res.status(400).json(errorBody(400, 'Validation failed', { details }));
    }
    next();
  };
}

module.exports = validate;
