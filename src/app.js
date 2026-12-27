const express = require('express');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const infoRoutes = require('./routes/info.routes');
const tasksRoutes = require('./routes/tasks.routes');

const app = express();

// The order matters: the logger prints req.id, so requestId must run before it.
app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/', infoRoutes);
app.use('/api/tasks', tasksRoutes);

// Reached only when no route above has answered.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
