const db = require('./config/db');
const bcrypt = require('bcryptjs');

async function updatePasswords() {
  try {
    const salt = bcrypt.genSaltSync(10);
    const correctHash = bcrypt.hashSync('123456', salt);
    console.log('Hash baru untuk 123456:', correctHash);

    // Update Guru
    const [resultGuru] = await db.query('UPDATE guru SET password = ?', [correctHash]);
    console.log(`Password ${resultGuru.affectedRows} guru berhasil di-update.`);

    // Update Siswa
    const [resultSiswa] = await db.query('UPDATE siswa SET password = ?', [correctHash]);
    console.log(`Password ${resultSiswa.affectedRows} siswa berhasil di-update.`);

  } catch (error) {
    console.error('Error updating passwords:', error);
  } finally {
    process.exit(0);
  }
}

updatePasswords();
