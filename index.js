const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const siswaRoutes = require('./routes/siswaRoutes');
const jenisCatatanRoutes = require('./routes/jenisCatatanRoutes');
const catatanRoutes = require('./routes/catatanRoutes');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/siswa', siswaRoutes);
app.use('/api/jenis-catatan', jenisCatatanRoutes);
app.use('/api/catatan', catatanRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Selamat datang di API ZiePoint' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint tidak ditemukan'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Terjadi kesalahan pada server'
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
