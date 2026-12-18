# Gotong Royong Lingkungan Sekitar

Game edukasi web interaktif bertema **Gotong Royong Lingkungan Sekitar** untuk anak SD kelas 1–3 (usia 6–9 tahun) dalam Bahasa Indonesia. Pemain memimpin tim kecil membersihkan dan menata lingkungan sekitar sambil belajar tentang kerja sama tim, kepedulian terhadap teman yang kelelahan, dan menjaga ruang bersama.

---

## Teknologi yang Digunakan

- **Frontend**: Next.js 15 (App Router, JavaScript `.js`/`.mjs`), React 19, Tailwind CSS v4, Lucide React
- **Backend (Opsional & Terpisah)**: Express.js 4 (`cors`, JSON API)
- **Pengujian**: Node.js built-in test runner (`node --test`)

---

## Struktur Proyek

```text
gotong-royong-sd/
├── package.json                     # Konfigurasi skrip & dependensi (type: module)
├── next.config.mjs                  # Konfigurasi Next.js
├── postcss.config.mjs               # Konfigurasi Tailwind CSS v4
├── jsconfig.json                    # Alias path (@/* -> ./src/*)
├── src/
│   ├── app/
│   │   ├── globals.css              # Gaya dasar, gradasi latar langit-rumput, animasi lembut
│   │   ├── layout.js                # Root layout & dekorasi latar belakang ramah anak
│   │   └── page.js                  # Halaman utama pengelola alur start, bermain, dilema, ringkasan
│   ├── data/
│   │   └── scenarios.js             # Data mode permainan, 3 karakter, 3 area, tugas bertahap, & dilema
│   ├── state/
│   │   └── gameReducer.js           # State game, reducer murni, logika co-op/istirahat, lencana & refleksi
│   ├── services/
│   │   └── reflectionClient.js      # Klien API ringan ke Express.js dengan fallback lokal otomatis
│   └── components/
│       ├── StartScreen.js           # Layar pembuka, pilihan 3 mode permainan, & pengenalan karakter
│       ├── TeamStatusBar.js         # Progres area, tombol Semangati Tim, sisa waktu, Semangat Tim & Lingkungan
│       ├── CharacterPanel.js        # Kartu 3 karakter, bar tenaga, status, & tombol Beri Istirahat
│       ├── AreaBoard.js             # Papan tugas per area, info cuaca, indikator Tugas Ringan/Berat
│       ├── DilemmaModal.js          # Modal dilema lapangan ramah anak dengan ikon aksi/emosi
│       └── SummaryScreen.js         # Layar ringkasan akhir, bintang, lencana prestasi, & poin refleksi
├── server/
│   ├── index.js                     # Entry point server Express.js (default port 4000)
│   ├── routes/
│   │   └── gameRoutes.js            # Definisi rute /api/health, /api/scenarios, /api/reflections
│   └── controllers/
│       └── gameController.js        # Handler endpoint skenario & penyimpanan catatan refleksi sesi
└── tests/
    └── gameReducer.test.js          # Unit test logika game menggunakan node --test
```

---

## Fitur & Mekanik Permainan

### 1. Tiga Mode Permainan
Pemain dapat memilih mode di layar awal (`StartScreen.js`):
- **🌟 Mode Petualangan**: Menyelesaikan 3 area secara berurutan dengan **20 langkah waktu**.
- **⚡ Mode Cepat**: Tantangan dengan **15 langkah waktu** untuk melatih kekompakan bekerja berdua.
- **🌈 Mode Santai**: Bermain **tanpa batas waktu** (`Mode Santai (∞)`), cocok untuk anak kelas 1–2 yang sedang berlatih membaca dan mengenal konsep gotong royong.

### 2. Tim Beranggotakan 3 Karakter & Indikator Tenaga
- **Sari (`🧹` Penyapu & Pembersih)**: Unggul dalam menyapu daun dan membersihkan sampah ringan.
- **Bima (`📦` Pembawa Barang)**: Kuat mengangkat kardus, pot berat, dan meja.
- **Raka (`🎨` Penata & Perapih)**: Teliti merapikan bangku, menyusun buku, dan mengecat.
- Setiap karakter memiliki bar **Tenaga (0–100%)** dan status visual:
  - `😄 Siap!` (tenaga > 25%)
  - `😓 Agak Lelah` (tenaga 1–25%, progres kerja melambat)
  - `😴 Istirahat` (tenaga 0%, otomatis beristirahat)
- Pemain dapat menekan **Beri Istirahat (+45%)** pada kartu karakter untuk memulihkan tenaga teman dan menambah **Semangat Tim**, atau menggunakan tombol **📣 Semangati Tim!** (3x per sesi) untuk memberi `+15%` tenaga ke seluruh tim dan `+8%` Semangat Tim.

### 3. Area Lingkungan & Tugas Bertahap
Permainan mencakup 3 area berurutan dengan suasana cuaca masing-masing:
1. **🏫 Halaman Sekolah** (*☀️ Pagi Cerah*)
2. **🌳 Taman RT** (*🍃 Angin Sepoi*)
3. **🏠 Pos Ronda & Balai Warga** (*🏘️ Warga Menyapa*)

Di setiap area, tugas muncul **secara bertahap** (gelombang 1 berisi 2 tugas awal, lalu gelombang 2 terbuka setelah minimal 1 tugas gelombang 1 selesai):
- **Tugas Ringan**: Dapat diselesaikan oleh 1 atau 2 teman.
- **Tugas Berat**: Jika dikerjakan **berdua (Mode Berdua)**, tugas selesai dalam 1 kali aksi dengan tenaga lebih hemat dan bonus **Semangat Tim**. Jika dikerjakan sendirian, tugas membutuhkan lebih banyak tenaga dan progres bertahap.

### 4. Dilema Kecil di Lapangan
Setelah menyelesaikan 2 tugas di suatu area, muncul modal dilema singkat (maksimal 2–3 kalimat pendek dengan ikon emosi/aksi), misalnya teman mengajak bermain bola saat kerja bakti, teman kewalahan mengangkat kardus, atau cat menetes ke lantai. Pilihan pemain memengaruhi **Semangat Tim**, **Kondisi Lingkungan**, atau **Sisa Waktu** secara bertingkat tanpa *game over* mendadak.

### 5. Layar Ringkasan Akhir, Lencana, & Refleksi
Di akhir sesi (`SummaryScreen.js`), pemain mendapatkan:
- Penilaian bintang (`⭐`), skor akhir **Semangat Tim**, **Kondisi Lingkungan**, dan jumlah tugas selesai.
- **Lencana Prestasi** sesuai gaya bermain:
  - `🤝 Bintang Kompak` (bekerja berdua minimal 3 kali)
  - `🥤 Sahabat Peduli` (memberi istirahat teman minimal 1 kali)
  - `✨ Penjaga Lingkungan` (Kondisi Lingkungan >= 75%)
  - `🏆 Tim Semangat` (Semangat Tim >= 85%)
  - `🌱 Pahlawan Pemula` (lencana awal bagi pemain yang baru mencoba)
- **3 poin refleksi sederhana** tentang kerja sama, membantu teman, dan menjaga lingkungan.
- Tombol **Main Lagi!** dan **🏠 Pilih Mode Lain**.

---

## Backend Express.js (Opsional)

Logika permainan berjalan sepenuhnya di sisi klien agar ringan dan tidak bergantung pada server eksternal. Namun, modul backend Express.js tersedia secara terpisah di folder `server/` untuk keperluan penyimpanan catatan refleksi atau pengambilan konfigurasi skenario:

- `GET /api/health` — Mengecek status layanan (`{ ok: true, service: "gotong-royong-api" }`)
- `GET /api/scenarios` — Mengambil data karakter dan daftar skenario area
- `GET /api/reflections` — Mengambil maksimal 20 catatan refleksi terbaru (di memori server)
- `POST /api/reflections` — Menyimpan catatan refleksi akhir sesi

Jika server Express tidak dijalankan, `src/services/reflectionClient.js` otomatis melakukan *fallback* lokal tanpa mengganggu permainan.

---

## Cara Menjalankan

1. **Instal dependensi** (jalankan di folder proyek `gotong-royong-sd`):
   ```powershell
   npm install
   ```

2. **Jalankan mode pengembangan (Next.js)**:
   ```powershell
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

3. **Atau jalankan build produksi**:
   ```powershell
   npm run build
   npm run start
   ```

4. *(Opsional)* **Jalankan backend Express.js** di terminal terpisah:
   ```powershell
   npm run server
   ```
   API berjalan di `http://localhost:4000`.

---

## Verifikasi & Pengujian

- **Menjalankan Unit Test**:
  ```powershell
  npm test
  ```
  Menjalankan `node --test tests/gameReducer.test.js` untuk memverifikasi alur mulai game, tugas bertahap, Mode Berdua, pemulihan stamina saat istirahat, dilema lapangan, Mode Santai, dan tombol Semangati Tim.

- **Memastikan Build Produksi Bersih**:
  ```powershell
  npm run build
  ```
