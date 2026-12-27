const errorBody = require('../utils/errorBody');

function methodNotAllowed(...allowedMethods) {
  return (req, res) => {
    res.status(405)
      .set('Allow', allowedMethods.join(', '))
      .json(errorBody(405, 'Method not allowed'));
  };
}

module.exports = methodNotAllowed;
