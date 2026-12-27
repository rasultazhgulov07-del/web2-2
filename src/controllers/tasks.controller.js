const tasksModel = require('../models/tasks.model');
const errorBody = require('../utils/errorBody');

function sendTaskNotFound(res) {
  res.status(404).json(errorBody(404, 'Task not found'));
}

async function getTasks(req, res) {
  const tasks = await tasksModel.findAll({ status: req.query.status });
  res.json({ count: tasks.length, data: tasks });
}

async function getTaskById(req, res) {
  const task = await tasksModel.findById(req.params.id);
  if (!task) return sendTaskNotFound(res);
  res.json({ data: task });
}

async function createTask(req, res) {
  const task = await tasksModel.create(req.body);
  res.status(201).set('Location', `${req.baseUrl}/${task.id}`).json({ data: task });
}

async function replaceTask(req, res) {
  const task = await tasksModel.replace(req.params.id, req.body);
  if (!task) return sendTaskNotFound(res);
  res.json({ data: task });
}

async function updateTask(req, res) {
  const task = await tasksModel.update(req.params.id, req.body);
  if (!task) return sendTaskNotFound(res);
  res.json({ data: task });
}

async function deleteTask(req, res) {
  const deleted = await tasksModel.remove(req.params.id);
  if (!deleted) return sendTaskNotFound(res);
  res.status(204).end();
}

module.exports = { getTasks, getTaskById, createTask, replaceTask, updateTask, deleteTask };
