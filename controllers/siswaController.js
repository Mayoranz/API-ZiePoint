const Siswa = require('../models/siswaModel');

exports.getAllSiswa = async (req, res, next) => {
  try {
    const siswa = await Siswa.getAll();
    res.json({
      status: 'success',
      data: siswa
    });
  } catch (error) {
    next(error);
  }
};

exports.searchSiswa = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.json({ status: 'success', data: [] });
    }
    const [rows] = await require('../config/db').query(
      'SELECT id, nama, kelas, nis FROM siswa WHERE nama LIKE ? OR nis LIKE ? OR kelas LIKE ?',
      [`%${q}%`, `%${q}%`, `%${q}%`]
    );
    res.json({ status: 'success', data: rows });
  } catch (error) {
    next(error);
  }
};

exports.getSiswaById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const siswa = await Siswa.getById(id);
    
    if (!siswa) {
      return res.status(404).json({
        status: 'fail',
        message: 'Siswa tidak ditemukan'
      });
    }

    res.json({
      status: 'success',
      data: siswa
    });
  } catch (error) {
    next(error);
  }
};

exports.createSiswa = async (req, res, next) => {
  try {
    const { nama, kelas, nis } = req.body;

    // Validasi input
    if (!nama || !kelas || !nis) {
      return res.status(400).json({
        status: 'fail',
        message: 'Nama, kelas, dan NIS harus diisi'
      });
    }

    const newId = await Siswa.create({ nama, kelas, nis });
    res.status(201).json({
      status: 'success',
      message: 'Data siswa berhasil ditambahkan',
      data: { id: newId, nama, kelas, nis }
    });
  } catch (error) {
    // Menangani error jika NIS duplikat
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        status: 'fail',
        message: 'NIS sudah terdaftar'
      });
    }
    next(error);
  }
};

exports.updateSiswa = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nama, kelas, nis } = req.body;

    // Validasi input
    if (!nama || !kelas || !nis) {
      return res.status(400).json({
        status: 'fail',
        message: 'Nama, kelas, dan NIS harus diisi'
      });
    }

    const affectedRows = await Siswa.update(id, { nama, kelas, nis });

    if (affectedRows === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'Siswa tidak ditemukan'
      });
    }

    res.json({
      status: 'success',
      message: 'Data siswa berhasil diperbarui'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        status: 'fail',
        message: 'NIS sudah terdaftar oleh siswa lain'
      });
    }
    next(error);
  }
};

exports.deleteSiswa = async (req, res, next) => {
  try {
    const { id } = req.params;
    const affectedRows = await Siswa.delete(id);

    if (affectedRows === 0) {
      return res.status(404).json({
        status: 'fail',
        message: 'Siswa tidak ditemukan'
      });
    }

    res.json({
      status: 'success',
      message: 'Data siswa berhasil dihapus'
    });
  } catch (error) {
    // Menangani foreign key constraint error jika siswa punya catatan
    if (error.code === 'ER_ROW_IS_REFERENCED_2' || error.code === 'ER_ROW_IS_REFERENCED') {
      return res.status(400).json({
        status: 'fail',
        message: 'Tidak dapat menghapus siswa karena memiliki data catatan'
      });
    }
    next(error);
  }
};
