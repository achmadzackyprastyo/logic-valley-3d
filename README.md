# Logic Valley — Game Pembelajaran Informatika 3D

Game edukasi interaktif untuk mempelajari **berpikir komputasional** melalui dua dunia berbasis WebGL 3D:
- **Slingshot Adventure:** tarik Piko, bidik sasaran A–D, lihat lintasan, lalu lepas untuk melontarkan karakter. Piko terbang dalam lintasan melengkung dan jawaban dinilai saat mendarat di sasaran.
- **Railway Puzzle:** ubah arah dan bentuk kepingan rel pada papan 5 × 4. Sambungkan jalur dari kereta ke salah satu dari 4 stasiun; jalankan kereta. Rel yang putus atau keluar dari papan tidak dapat dilalui.

Terdapat 6 misi per dunia (12 total), mencakup dekomposisi, pengenalan pola, abstraksi, dan algoritma. Setiap jawaban benar memberikan hingga 100 poin; salah dapat dicoba lagi dengan pengurangan poin. Tersedia materi ringkas, penjelasan jawaban, animasi, efek suara opsional, serta skor dan progres tersimpan di browser.

## Menjalankan di VS Code (Windows)

1. Ekstrak folder ZIP.
2. Buka folder `computational-quest` dengan **File > Open Folder** di VS Code.
3. Pastikan Node.js versi 20 atau lebih baru sudah terpasang. Cek melalui terminal:

   ```powershell
   node -v
   npm -v
   ```

4. Buka Terminal > New Terminal. Jalankan:

   ```powershell
   npm install
   npm run dev
   ```

5. Buka **http://localhost:3000** di Chrome atau Edge. Jangan membuka index.html langsung sebagai file (modul JS membutuhkan server). WebGL dan akselerasi grafis harus tersedia.

## Deploy ke Railway

1. Buat repository GitHub untuk proyek ini. Masukkan **semua isi folder computational-quest** ke root repository (package.json harus paling atas, bukan di folder kedua).
2. Di Railway buat project baru dan pilih deploy dari GitHub repo, lalu pilih repository tersebut.
3. Start command sudah disediakan oleh `railway.json`: `npm start`.
4. Server mendengarkan variabel `PORT` yang diberikan platform dan bind ke `0.0.0.0`. Tidak perlu memasukkan API key atau database. Endpoint healthcheck: `/health`.
5. Pada bagian networking/public networking service Railway, buat public domain. Buka domain itu dan coba kedua dunia.

Jika platform meminta perintah build, cukup `npm install`. Tidak ada proses bundling.

## Kontrol

- **Ketapel:** tap/klik karakter di ketapel, tahan, tarik ke bawah dan berlawanan arah sasaran. Lihat garis titik-titik dan indikator sasaran, lepas saat sudah tepat. Keyboard: fokus canvas; panah kiri/kanan (arah), panah atas/bawah (kekuatan), Enter (luncurkan).
- **Rel:** klik kepingan untuk berganti di antara dua rel lurus dan empat rel belok. Mulai dari kepingan paling bawah di kolom B. Sambungkan ke stasiun mana pun di atas, tekan Jalankan kereta. Jalur yang valid disorot kuning.
- **Materi:** klik menu Materi untuk membaca konsep dan contoh.
- **Progres:** disimpan lokal per browser/perangkat, tidak ada login atau database. Tekan Mulai ulang semua misi untuk kembali ke awal.

## Struktur proyek

```
computational-quest/
  package.json
  package-lock.json
  server.js
  railway.json
  public/
    index.html
    style.css
    engine.js       # mesin WebGL, geometri 3D, pencahayaan dan kamera
    world.js        # dunia, karakter Piko, rel, kereta, lintasan
    game.js         # kontrol, skor, progres dan antarmuka
    logic.js        # deteksi sasaran dan validasi koneksi rel
    questions.js    # bank soal dan materi (mudah diedit)
    piko.svg
    favicon.svg
  tests/
    logic.test.js
    integration.test.js
```

## Menambah atau mengedit soal

Buka `public/questions.js`. Setiap soal memiliki:
- `topic`: nama materi yang harus cocok dengan daftar `topics`
- `q`: teks pertanyaan
- `a`: empat opsi jawaban (A–D)
- `correct`: indeks jawaban (0 = A, 1 = B, 2 = C, 3 = D)
- `why`: penjelasan jawaban

Jumlah misi antarmuka saat ini dirancang untuk 12 soal (6 di setiap mode). Jika menambah jumlah soal, sesuaikan label total di index.html dan perhitungan progress di game.js.

## Teknologi dan aset

HTML, CSS, JavaScript ES Modules, mesin WebGL 3D buatan khusus, Node.js HTTP server. Seluruh geometri, karakter, dan ilustrasi adalah orisinal, dibentuk secara prosedural tanpa unduhan aset eksternal. Tidak membutuhkan pustaka npm tambahan.

## Pengujian

```powershell
npm test
```

Unit test mencakup empat tujuan stasiun, rel putus, pemilihan bentuk rel, deteksi target, dan struktur bank soal.

Folder `previews/` berisi dua hasil render geometri 3D dari mesin game (bukan tangkapan layar browser). Pengujian otomatis mencakup drag ketapel, input keyboard, jawaban salah/benar, perhitungan skor, validasi rel, progres, dan posisi dunia pada ukuran layar desktop/mobile. Shader dan kedua dunia juga dirender dengan OpenGL ES. Pengujian menggunakan browser visual lengkap dan deploy Railway belum dilakukan.
