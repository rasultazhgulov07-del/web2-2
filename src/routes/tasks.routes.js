const express = require('express');
const tasksController = require('../controllers/tasks.controller');
const { validateTask } = require('../models/tasks.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(tasksController.getTasks)
  .post(validate(validateTask), tasksController.createTask)
  .all(methodNotAllowed('GET', 'POST'));

router.route('/:id')
  .get(tasksController.getTaskById)
  .put(validate(validateTask), tasksController.replaceTask)
  .patch(validate(validateTask, { partial: true }), tasksController.updateTask)
  .delete(tasksController.deleteTask)
  .all(methodNotAllowed('GET', 'PUT', 'PATCH', 'DELETE'));

module.exports = router;
