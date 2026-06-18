const express = require('express');
const router = express.Router();
const jenisCatatanController = require('../controllers/jenisCatatanController');

router.get('/', jenisCatatanController.getAllJenisCatatan);
router.get('/pelanggaran', jenisCatatanController.getPelanggaran);
router.get('/prestasi', jenisCatatanController.getPrestasi);

module.exports = router;
