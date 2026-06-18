const db = require('./config/db');

async function checkGuru() {
  try {
    const [rows] = await db.query('SELECT * FROM guru');
    console.log('Data Guru di Database:', rows);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
}

checkGuru();
