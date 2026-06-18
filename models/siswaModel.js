const db = require('../config/db');

const Siswa = {
  // Mendapatkan semua data siswa
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM siswa');
    return rows;
  },

  // Mendapatkan data siswa berdasarkan ID
  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM siswa WHERE id = ?', [id]);
    return rows[0];
  },

  // Menambahkan siswa baru
  create: async (data) => {
    const { nama, kelas, nis } = data;
    const [result] = await db.query(
      'INSERT INTO siswa (nama, kelas, nis) VALUES (?, ?, ?)',
      [nama, kelas, nis]
    );
    return result.insertId;
  },

  // Memperbarui data siswa
  update: async (id, data) => {
    const { nama, kelas, nis } = data;
    const [result] = await db.query(
      'UPDATE siswa SET nama = ?, kelas = ?, nis = ? WHERE id = ?',
      [nama, kelas, nis, id]
    );
    return result.affectedRows;
  },

  // Menghapus siswa
  delete: async (id) => {
    const [result] = await db.query('DELETE FROM siswa WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Siswa;
