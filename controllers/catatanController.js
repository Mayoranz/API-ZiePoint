const Catatan = require('../models/catatanModel');
const Siswa = require('../models/siswaModel');
const JenisCatatan = require('../models/jenisCatatanModel');

exports.getAllCatatan = async (req, res, next) => {
  try {
    const catatan = await Catatan.getAll();
    res.json({
      status: 'success',
      data: catatan
    });
  } catch (error) {
    next(error);
  }
};

exports.getCatatanBySiswaId = async (req, res, next) => {
  try {
    const { id_siswa } = req.params;
    
    // Cek apakah siswa ada
    const siswa = await Siswa.getById(id_siswa);
    if (!siswa) {
      return res.status(404).json({
        status: 'fail',
        message: 'Siswa tidak ditemukan'
      });
    }

    const catatan = await Catatan.getBySiswaId(id_siswa);
    res.json({
      status: 'success',
      data: {
        siswa: siswa,
        catatan: catatan
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.createCatatan = async (req, res, next) => {
  try {
    const { id_guru, id_siswa, id_jenis, tanggal, keterangan } = req.body;

    // Validasi input
    if (!id_siswa || !id_jenis || !tanggal) {
      return res.status(400).json({
        status: 'fail',
        message: 'ID Siswa, ID Jenis, dan Tanggal harus diisi'
      });
    }

    // Pastikan siswa ada
    const siswa = await Siswa.getById(id_siswa);
    if (!siswa) {
      return res.status(404).json({
        status: 'fail',
        message: 'Siswa tidak ditemukan'
      });
    }

    // Pastikan jenis catatan ada
    const jenis = await JenisCatatan.getById(id_jenis);
    if (!jenis) {
      return res.status(404).json({
        status: 'fail',
        message: 'Jenis catatan tidak ditemukan'
      });
    }

    // Default id_guru bisa di-set ke NULL jika tidak dikirim (atau harus ada berdasarkan kebutuhan aplikasi)
    const newId = await Catatan.create({ 
      id_guru: id_guru || null, 
      id_siswa, 
      id_jenis, 
      tanggal, 
      keterangan: keterangan || '' 
    });

    res.status(201).json({
      status: 'success',
      message: 'Catatan berhasil ditambahkan',
      data: {
        id_catatan: newId,
        id_guru: id_guru || null,
        id_siswa,
        id_jenis,
        tanggal,
        keterangan
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteCatatan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await Catatan.delete(id);

    if (affectedRows === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'Catatan tidak ditemukan'
      });
    }

    res.json({
      status: 'success',
      message: 'Catatan berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
};
