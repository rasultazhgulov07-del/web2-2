const express = require('express');
const infoController = require('../controllers/info.controller');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router.route('/')
  .get(infoController.getInfo)
  .all(methodNotAllowed('GET'));

module.exports = router;
