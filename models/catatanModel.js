const db = require('../config/db');

const Catatan = {
  // Mendapatkan semua catatan beserta detail siswa dan jenis catatan
  getAll: async () => {
    const query = `
      SELECT 
        c.id_catatan, c.tanggal, c.keterangan,
        s.id AS id_siswa, s.nama AS nama_siswa, s.kelas, s.nis,
        j.id_jenis, j.nama AS nama_jenis, j.tipe, j.poin
      FROM catatan_siswa c
      JOIN siswa s ON c.id_siswa = s.id
      JOIN jenis_catatan j ON c.id_jenis = j.id_jenis
      ORDER BY c.tanggal DESC
    `;
    const [rows] = await db.query(query);
    return rows;
  },

  // Mendapatkan catatan berdasarkan ID Siswa
  getBySiswaId: async (id_siswa) => {
    const query = `
      SELECT 
        c.id_catatan, c.tanggal, c.keterangan,
        j.id_jenis, j.nama AS nama_jenis, j.tipe, j.poin
      FROM catatan_siswa c
      JOIN jenis_catatan j ON c.id_jenis = j.id_jenis
      WHERE c.id_siswa = ?
      ORDER BY c.tanggal DESC
    `;
    const [rows] = await db.query(query, [id_siswa]);
    return rows;
  },

  // Menambahkan catatan baru
  create: async (data) => {
    const { id_guru, id_siswa, id_jenis, tanggal, keterangan } = data;
    const [result] = await db.query(
      'INSERT INTO catatan_siswa (id_guru, id_siswa, id_jenis, tanggal, keterangan) VALUES (?, ?, ?, ?, ?)',
      [id_guru, id_siswa, id_jenis, tanggal, keterangan]
    );
    return result.insertId;
  },

  // Menghapus catatan
  delete: async (id) => {
    const [result] = await db.query('DELETE FROM catatan_siswa WHERE id_catatan = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Catatan;
