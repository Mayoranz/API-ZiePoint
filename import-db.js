const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Pastikan user MySQL Anda adalah 'root'
  password: '',      // Dan password kosong. Sesuaikan jika berbeda!
  multipleStatements: true
});

const sqlPath = path.join(__dirname, 'db_sekolah.sql');
const sql = fs.readFileSync(sqlPath, 'utf8');

console.log('Memulai import database...');

pool.query(sql, (err, results) => {
  if (err) {
    console.error('❌ Gagal melakukan import:', err.message);
  } else {
    console.log('✅ Database db_sekolah dan tabel-tabelnya berhasil di-import!');
  }
  pool.end();
});
