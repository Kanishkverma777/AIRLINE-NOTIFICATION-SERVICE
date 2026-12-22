const express = require('express');
const { infoController , emailController } = require('../../controllers');

const router = express.Router();

router.get('/info', infoController.info);

/**
 * api : /api/v1/tickets
 * method : POST
 * access : PUBLIC
 * description : create a new ticket
 */

router.post('/tickets', emailController.create);

module.exports = router;