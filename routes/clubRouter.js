const express = require('express');
const router = express.Router();
const clubController = require('../controllers/clubController');
const adminController = require('../controllers/adminController');
const { ensureAuth } = require('../middleware/auth');

router.use(ensureAuth); // everything below requires login

router.get('/join', clubController.joinGet); // GET  /club/join -> the passcode form
router.post('/join', clubController.joinPost); // POST /club/join -> check the member passcode

router.get('/admin', adminController.adminGet); // GET /club/admin -> show the admin passcode form
router.post('/admin', adminController.adminPost); // POST /club/admin -> check the admin passcode

module.exports = router;
