const db = require('../config/db');

const JenisCatatan = {
  // Mendapatkan semua jenis catatan
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM jenis_catatan');
    return rows;
  },

  // Mendapatkan jenis catatan berdasarkan tipe (pelanggaran / prestasi)
  getByTipe: async (tipe) => {
    const [rows] = await db.query('SELECT * FROM jenis_catatan WHERE tipe = ?', [tipe]);
    return rows;
  },
  
  // Mendapatkan jenis catatan berdasarkan ID
  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM jenis_catatan WHERE id_jenis = ?', [id]);
    return rows[0];
  }
};

module.exports = JenisCatatan;
