// The status code is known only after the response is sent, so the line is printed on 'finish'.
function logger(req, res, next) {
  const startedAt = Date.now();

  res.on('finish', () => {
    const time = new Date().toISOString();
    const duration = Date.now() - startedAt;
    console.log(`[${time}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = logger;
