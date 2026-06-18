const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'ziepoint_secret_key_123';

exports.loginGuru = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ status: 'fail', message: 'Email dan password harus diisi' });
    }

    const [rows] = await db.query('SELECT * FROM guru WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ status: 'fail', message: 'Email atau password salah' });
    }

    const guru = rows[0];
    const isMatch = await bcrypt.compare(password, guru.password);

    if (!isMatch) {
      return res.status(401).json({ status: 'fail', message: 'Email atau password salah' });
    }

    const token = jwt.sign({ id: guru.id_guru, role: 'guru' }, SECRET_KEY, { expiresIn: '1d' });

    res.json({
      status: 'success',
      message: 'Login berhasil',
      data: {
        token,
        user: { id: guru.id_guru, nama: guru.nama, nip: guru.nip, role: 'guru' }
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.loginSiswa = async (req, res, next) => {
  try {
    const { nis, password } = req.body;

    if (!nis || !password) {
      return res.status(400).json({ status: 'fail', message: 'NIS dan password harus diisi' });
    }

    const [rows] = await db.query('SELECT * FROM siswa WHERE nis = ?', [nis]);
    if (rows.length === 0) {
      return res.status(401).json({ status: 'fail', message: 'NIS atau password salah' });
    }

    const siswa = rows[0];
    const isMatch = await bcrypt.compare(password, siswa.password);

    if (!isMatch) {
      return res.status(401).json({ status: 'fail', message: 'NIS atau password salah' });
    }

    const token = jwt.sign({ id: siswa.id, role: 'siswa' }, SECRET_KEY, { expiresIn: '1d' });

    res.json({
      status: 'success',
      message: 'Login berhasil',
      data: {
        token,
        user: { id: siswa.id, nama: siswa.nama, nis: siswa.nis, kelas: siswa.kelas, role: 'siswa' }
      }
    });
  } catch (error) {
    next(error);
  }
};
