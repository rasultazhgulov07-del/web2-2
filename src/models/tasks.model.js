const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, '../../data/tasks.json');

const FIELDS = ['title', 'description', 'status', 'dueDate'];
const STATUSES = ['todo', 'in-progress', 'done'];
const TITLE_MAX_LENGTH = 100;

async function readTasks() {
  const text = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(text);
}

async function saveTasks(tasks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// Keeps only the fields a client may set: id, timestamps and unknown fields are dropped.
function pickFields(input) {
  const entries = FIELDS
    .filter((field) => input[field] !== undefined)
    .map((field) => [field, input[field]]);
  return Object.fromEntries(entries);
}

// new Date() turns 2027-02-31 into 3 March, so the result is compared with the input.
function isCalendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Returns a list of all problems; an empty list means the input is valid.
// partial: true (PATCH) allows required fields to be missing.
function validateTask(input, { partial = false } = {}) {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return ['request body must be a JSON object'];
  }

  const { title, description, status, dueDate } = input;
  const problems = [];

  if (title === undefined) {
    if (!partial) problems.push('title is required');
  } else if (typeof title !== 'string') {
    problems.push('title must be a string');
  } else if (title.trim() === '' || title.length > TITLE_MAX_LENGTH) {
    problems.push(`title must be 1-${TITLE_MAX_LENGTH} characters long`);
  }

  if (description !== undefined && typeof description !== 'string') {
    problems.push('description must be a string');
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    problems.push(`status must be one of: ${STATUSES.join(', ')}`);
  }
  if (dueDate !== undefined && !isCalendarDate(dueDate)) {
    problems.push('dueDate must be a valid date in YYYY-MM-DD format');
  }

  return problems;
}

async function findAll({ status } = {}) {
  const tasks = await readTasks();
  if (status === undefined) return tasks;
  const wanted = String(status).toLowerCase();
  return tasks.filter((task) => task.status === wanted);
}

async function findById(id) {
  const tasks = await readTasks();
  return tasks.find((task) => task.id === id);
}

async function create(input) {
  const tasks = await readTasks();
  const now = new Date().toISOString();
  const task = { id: crypto.randomUUID(), ...pickFields(input), createdAt: now, updatedAt: now };
  tasks.push(task);
  await saveTasks(tasks);
  return task;
}

// PUT: the old fields are discarded, only id and createdAt survive.
async function replace(id, input) {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return undefined;

  const { createdAt } = tasks[index];
  tasks[index] = { id, ...pickFields(input), createdAt, updatedAt: new Date().toISOString() };
  await saveTasks(tasks);
  return tasks[index];
}

// PATCH: the fields that were sent are written over the old ones.
async function update(id, input) {
  const tasks = await readTasks();
  const task = tasks.find((item) => item.id === id);
  if (!task) return undefined;

  Object.assign(task, pickFields(input), { updatedAt: new Date().toISOString() });
  await saveTasks(tasks);
  return task;
}

async function remove(id) {
  const tasks = await readTasks();
  const remaining = tasks.filter((task) => task.id !== id);
  if (remaining.length === tasks.length) return false;
  await saveTasks(remaining);
  return true;
}

module.exports = { validateTask, findAll, findById, create, replace, update, remove };
