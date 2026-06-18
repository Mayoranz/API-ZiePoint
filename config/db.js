const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Ganti dengan username database Anda jika berbeda
  password: '',      // Ganti dengan password database Anda jika ada
  database: 'db_sekolah',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Mengecek koneksi
pool.getConnection((err, connection) => {
  if (err) {
    console.error('Koneksi ke database gagal:', err.message);
  } else {
    console.log('Berhasil terkoneksi ke database db_sekolah.');
    connection.release();
  }
});

module.exports = pool.promise();
