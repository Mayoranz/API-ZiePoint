-- Buat database jika belum ada
DROP DATABASE IF EXISTS db_sekolah;
CREATE DATABASE db_sekolah;
USE db_sekolah;

-- Tabel siswa
CREATE TABLE IF NOT EXISTS siswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  kelas VARCHAR(50) NOT NULL,
  nis VARCHAR(20) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Tabel jenis_catatan
CREATE TABLE IF NOT EXISTS jenis_catatan (
  id_jenis INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  deskripsi TEXT NOT NULL,
  tipe ENUM('pelanggaran','prestasi') NOT NULL,
  poin INT NOT NULL
);

-- Tabel guru
CREATE TABLE IF NOT EXISTS guru (
  id_guru INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  nip VARCHAR(30) UNIQUE,
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Tabel catatan_siswa
CREATE TABLE IF NOT EXISTS catatan_siswa (
  id_catatan INT AUTO_INCREMENT PRIMARY KEY,
  id_guru INT,
  id_siswa INT,
  id_jenis INT,
  tanggal DATE NOT NULL,
  keterangan TEXT,
  FOREIGN KEY (id_siswa) REFERENCES siswa(id),
  FOREIGN KEY (id_jenis) REFERENCES jenis_catatan(id_jenis)
);

-- Seed data jenis_catatan (Pelanggaran & Prestasi)
INSERT INTO jenis_catatan (nama, deskripsi, tipe, poin) VALUES
('Terlambat Masuk Sekolah', 'Siswa datang terlambat lebih dari 15 menit', 'pelanggaran', 5),
('Tidak Mengerjakan PR', 'Siswa tidak mengumpulkan tugas tepat waktu', 'pelanggaran', 10),
('Membolos', 'Siswa tidak hadir tanpa keterangan', 'pelanggaran', 20),
('Tidak Memakai Atribut', 'Tidak menggunakan atribut lengkap saat upacara bendera', 'pelanggaran', 5),
('Juara 1 Lomba Akademik Tingkat Kota', 'Meraih juara 1 pada olimpiade atau lomba serupa', 'prestasi', 50),
('Juara Lomba Kabupaten', 'Berhasil meraih juara 1 lomba matematika tingkat kabupaten', 'prestasi', 30),
('Menjadi Pengurus OSIS', 'Aktif sebagai pengurus inti OSIS', 'prestasi', 20),
('Mewakili Sekolah di Tingkat Nasional', 'Menjadi delegasi sekolah di perlombaan nasional', 'prestasi', 100);

-- Seed data guru (Opsional)
-- Password untuk akun di bawah ini adalah "123456"
INSERT INTO guru (nama, nip, email, password) VALUES
('Bapak Fajar', '198001012005011001', 'guru@sekolah.com', '$2b$10$astAWzYYGWTtQiOM6tnKtuZ2c5D6XonFTt8RGcT4BmMF3x3dKk7F6');

-- Seed data siswa (Opsional)
-- Password untuk akun di bawah ini adalah "123456"
INSERT INTO siswa (nama, kelas, nis, password) VALUES
('Budi Santoso', '10-A', '2023001', '$2b$10$astAWzYYGWTtQiOM6tnKtuZ2c5D6XonFTt8RGcT4BmMF3x3dKk7F6'),
('Siti Aminah', '10-B', '2023002', '$2b$10$astAWzYYGWTtQiOM6tnKtuZ2c5D6XonFTt8RGcT4BmMF3x3dKk7F6');
