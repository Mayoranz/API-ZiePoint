# ZiePoint REST API

REST API backend untuk aplikasi pencatatan poin siswa menggunakan Node.js, Express.js, dan MySQL2.

## Persiapan Database

1. Buka MySQL server Anda (misalnya melalui XAMPP atau MySQL Workbench).
2. Import file `db_sekolah.sql` ke dalam MySQL. File ini akan membuat database `db_sekolah`, tabel, serta seed data untuk jenis catatan.
3. Pastikan konfigurasi user dan password database Anda di file `config/db.js` sudah sesuai:
   ```javascript
   const pool = mysql.createPool({
     host: 'localhost',
     user: 'root',      // Ganti jika perlu
     password: '',      // Ganti jika perlu
     database: 'db_sekolah',
     waitForConnections: true,
     connectionLimit: 10,
     queueLimit: 0
   });
   ```

## Cara Menjalankan Project

1. Buka terminal/command prompt di dalam folder `API-ZiePoint`.
2. Install dependency jika belum:
   ```bash
   npm install
   ```
3. Jalankan server:
   ```bash
   node index.js
   ```
   *Note: Server akan berjalan di `http://localhost:3000`*

## Contoh Request di Postman

Berikut adalah contoh payload untuk melakukan test di Postman.

### 1. SISWA

**GET All Siswa**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/siswa`

**GET Siswa by ID**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/siswa/1`

**POST Tambah Siswa**
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/siswa`
- **Body:** (raw -> JSON)
  ```json
  {
    "nama": "Andi Firmansyah",
    "kelas": "11-IPA",
    "nis": "2023003"
  }
  ```

**PUT Update Siswa**
- **Method:** `PUT`
- **URL:** `http://localhost:3000/api/siswa/1`
- **Body:** (raw -> JSON)
  ```json
  {
    "nama": "Budi Santoso Diperbarui",
    "kelas": "10-A",
    "nis": "2023001"
  }
  ```

**DELETE Hapus Siswa**
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/siswa/1`

---

### 2. JENIS CATATAN

**GET All Jenis Catatan**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/jenis-catatan`

**GET Jenis Catatan Pelanggaran**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/jenis-catatan/pelanggaran`

**GET Jenis Catatan Prestasi**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/jenis-catatan/prestasi`

---

### 3. CATATAN SISWA

**GET All Catatan**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/catatan`

**GET Catatan berdasarkan ID Siswa**
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/catatan/1`

**POST Tambah Catatan**
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/catatan`
- **Body:** (raw -> JSON)
  ```json
  {
    "id_guru": 1,
    "id_siswa": 1,
    "id_jenis": 1,
    "tanggal": "2023-10-25",
    "keterangan": "Datang terlambat saat jam pelajaran pertama"
  }
  ```

**DELETE Hapus Catatan**
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/catatan/1`
