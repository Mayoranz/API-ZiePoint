const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { verifyToken, isGuru, isSiswa } = require('../middleware/authMiddleware');

router.get('/guru', verifyToken, isGuru, dashboardController.getDashboardGuru);
router.get('/siswa/:id', verifyToken, dashboardController.getDashboardSiswa);

module.exports = router;
