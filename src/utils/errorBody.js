// Single place that defines the JSON shape of every error response.
function errorBody(status, message, extra = {}) {
  return { error: { status, message, ...extra } };
}

module.exports = errorBody;
