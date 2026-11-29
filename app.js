require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  throw new Error('Simulasi Bug Produksi');
});

// === AREA PENDAFTARAN RUTE MODUL TIM ===

// Rute modul buku dan anggota akan ditambahkan di bawah ini.

// Fitur Mahasiswa B
const bukuRoutes = require('./routes/bukuRoutes');
app.use('/api/buku', bukuRoutes);

// Fitur Mahasiswa C
const anggotaRoutes = require('./routes/anggotaRoutes');
app.use('/api/anggota', anggotaRoutes);


app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});