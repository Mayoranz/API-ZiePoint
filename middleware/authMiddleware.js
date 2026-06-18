const jwt = require('jsonwebtoken');
const SECRET_KEY = 'ziepoint_secret_key_123'; // Dalam produksi, gunakan process.env.SECRET_KEY

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ status: 'fail', message: 'Token tidak tersedia' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ status: 'fail', message: 'Token tidak valid' });
  }
};

exports.isGuru = (req, res, next) => {
  if (req.user && req.user.role === 'guru') {
    next();
  } else {
    return res.status(403).json({ status: 'fail', message: 'Akses ditolak, khusus Guru' });
  }
};

exports.isSiswa = (req, res, next) => {
  if (req.user && req.user.role === 'siswa') {
    next();
  } else {
    return res.status(403).json({ status: 'fail', message: 'Akses ditolak, khusus Siswa' });
  }
};
