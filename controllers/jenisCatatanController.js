const JenisCatatan = require('../models/jenisCatatanModel');

exports.getAllJenisCatatan = async (req, res, next) => {
  try {
    const jenis = await JenisCatatan.getAll();
    res.json({
      status: 'success',
      data: jenis
    });
  } catch (error) {
    next(error);
  }
};

exports.getPelanggaran = async (req, res, next) => {
  try {
    const jenis = await JenisCatatan.getByTipe('pelanggaran');
    res.json({
      status: 'success',
      data: jenis
    });
  } catch (error) {
    next(error);
  }
};

exports.getPrestasi = async (req, res, next) => {
  try {
    const jenis = await JenisCatatan.getByTipe('prestasi');
    res.json({
      status: 'success',
      data: jenis
    });
  } catch (error) {
    next(error);
  }
};
