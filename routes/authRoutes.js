const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login-guru', authController.loginGuru);
router.post('/login-siswa', authController.loginSiswa);

module.exports = router;
