const db = require('../config/db');

exports.getDashboardGuru = async (req, res, next) => {
  try {
    // Total Siswa
    const [siswaRows] = await db.query('SELECT COUNT(*) as total FROM siswa');
    const totalSiswa = siswaRows[0].total;

    // Total Prestasi & Pelanggaran
    const [catatanRows] = await db.query(`
      SELECT j.tipe, COUNT(c.id_catatan) as total
      FROM catatan_siswa c
      JOIN jenis_catatan j ON c.id_jenis = j.id_jenis
      GROUP BY j.tipe
    `);

    let totalPrestasi = 0;
    let totalPelanggaran = 0;
    catatanRows.forEach(row => {
      if (row.tipe === 'prestasi') totalPrestasi = row.total;
      if (row.tipe === 'pelanggaran') totalPelanggaran = row.total;
    });

    // Aktivitas Terbaru (5 Catatan terakhir)
    const [aktivitasRows] = await db.query(`
      SELECT 
        c.id_catatan, c.tanggal, c.keterangan,
        s.nama AS nama_siswa,
        j.nama AS nama_jenis, j.tipe, j.poin
      FROM catatan_siswa c
      JOIN siswa s ON c.id_siswa = s.id
      JOIN jenis_catatan j ON c.id_jenis = j.id_jenis
      ORDER BY c.tanggal DESC, c.id_catatan DESC
      LIMIT 5
    `);

    res.json({
      status: 'success',
      data: {
        totalSiswa,
        totalPrestasi,
        totalPelanggaran,
        aktivitasTerbaru: aktivitasRows
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getDashboardSiswa = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Pastikan siswa hanya bisa melihat dashboardnya sendiri
    if (req.user.role === 'siswa' && req.user.id !== parseInt(id)) {
      return res.status(403).json({ status: 'fail', message: 'Tidak diizinkan melihat data siswa lain' });
    }

    const [rows] = await db.query(`
      SELECT j.tipe, COUNT(c.id_catatan) as total_catatan, SUM(j.poin) as total_poin
      FROM catatan_siswa c
      JOIN jenis_catatan j ON c.id_jenis = j.id_jenis
      WHERE c.id_siswa = ?
      GROUP BY j.tipe
    `, [id]);

    let poinPrestasi = 0;
    let poinPelanggaran = 0;
    let catatanPrestasi = 0;
    let catatanPelanggaran = 0;

    rows.forEach(row => {
      if (row.tipe === 'prestasi') {
        poinPrestasi = row.total_poin || 0;
        catatanPrestasi = row.total_catatan || 0;
      }
      if (row.tipe === 'pelanggaran') {
        poinPelanggaran = row.total_poin || 0;
        catatanPelanggaran = row.total_catatan || 0;
      }
    });

    res.json({
      status: 'success',
      data: {
        poinPrestasi,
        poinPelanggaran,
        catatanPrestasi,
        catatanPelanggaran
      }
    });
  } catch (error) {
    next(error);
  }
};
