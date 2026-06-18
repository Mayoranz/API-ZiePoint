const express = require('express');
const router = express.Router();
const catatanController = require('../controllers/catatanController');

router.get('/', catatanController.getAllCatatan);
router.get('/:id_siswa', catatanController.getCatatanBySiswaId);
router.post('/', catatanController.createCatatan);
router.delete('/:id', catatanController.deleteCatatan);

module.exports = router;
