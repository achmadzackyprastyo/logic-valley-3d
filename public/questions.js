export const topics={
  'Dekomposisi':{icon:'🧩',text:'Memecah masalah besar menjadi bagian kecil yang lebih mudah dikerjakan.',example:'Membuat aplikasi sekolah: pisahkan login, jadwal, dan nilai.'},
  'Pengenalan Pola':{icon:'🔎',text:'Menemukan kesamaan, pengulangan, atau hubungan dari sejumlah masalah.',example:'Menemukan bahwa jadwal piket berulang setiap minggu.'},
  'Abstraksi':{icon:'🎯',text:'Memilih informasi yang penting dan mengabaikan detail yang tidak diperlukan.',example:'Peta hanya menampilkan jalan dan lokasi penting, bukan setiap benda.'},
  'Algoritma':{icon:'🧠',text:'Menyusun langkah-langkah yang jelas, terurut, dan dapat dijalankan.',example:'Resep memasak: siapkan bahan, campur, panaskan, sajikan.'}
};
export const questions={
 slingshot:[
 {topic:'Dekomposisi',q:'Tim kelas membuat aplikasi jadwal piket. Langkah mana yang menunjukkan dekomposisi?',a:['Membagi tugas menjadi login, jadwal, dan notifikasi','Mengganti seluruh warna aplikasi','Menghapus semua data','Menyalin aplikasi tanpa memahami'],correct:0,why:'Dekomposisi memecah pekerjaan kompleks menjadi beberapa tugas yang lebih kecil.'},
 {topic:'Pengenalan Pola',q:'Deret 2, 4, 6, 8, ... memiliki pola apa?',a:['Dikali tiga','Ditambah dua','Dikurangi satu','Bilangan acak'],correct:1,why:'Selisih tiap bilangan adalah dua, sehingga angka berikutnya adalah 10.'},
 {topic:'Abstraksi',q:'Saat membuat peta sekolah, informasi apa yang paling relevan?',a:['Warna sepatu siswa','Merek meja kelas','Lokasi ruang kelas dan pintu keluar','Nama semua pengunjung'],correct:2,why:'Abstraksi memilih detail penting sesuai tujuan peta.'},
 {topic:'Algoritma',q:'Urutan paling tepat untuk menyalakan komputer adalah ...',a:['Buka aplikasi → tekan tombol daya','Tekan tombol daya → tutup komputer','Masuk akun → sambungkan daya','Sambungkan daya → tekan tombol daya → masuk akun'],correct:3,why:'Algoritma mengurutkan langkah agar tujuan tercapai dengan benar.'},
 {topic:'Dekomposisi',q:'Untuk menyelenggarakan lomba, panitia sebaiknya ...',a:['Membagi tugas pendaftaran, perlengkapan, dan penilaian','Mengerjakan semuanya bersamaan tanpa rencana','Mengabaikan tugas sulit','Menentukan pemenang terlebih dahulu'],correct:0,why:'Membagi pekerjaan membuat masalah lebih terkelola.'},
 {topic:'Pengenalan Pola',q:'Lampu berkedip merah, biru, merah, biru. Warna berikutnya adalah ...',a:['Hijau','Merah','Kuning','Putih'],correct:1,why:'Pola dua warna berulang: merah, biru.'}
 ],
 rail:[
 {topic:'Algoritma',q:'Urutan menyeduh teh yang paling logis adalah ...',a:['Minum → tuang air → teh','Buang teh → panaskan air','Siapkan teh → tuang air panas → aduk','Aduk gelas kosong → minum'],correct:2,why:'Setiap langkah harus tersusun runtut agar hasilnya sesuai tujuan.'},
 {topic:'Abstraksi',q:'Untuk menghitung total belanja, data yang diperlukan adalah ...',a:['Warna tas belanja','Nama pemilik toko','Musik di toko','Harga dan jumlah barang'],correct:3,why:'Harga dan jumlah diperlukan untuk menghitung total; detail lain tidak berpengaruh.'},
 {topic:'Dekomposisi',q:'Membuat permainan dapat dipecah menjadi bagian ...',a:['Karakter, aturan, tampilan, dan skor','Hanya judul','Hanya warna latar','Hanya gambar ikon'],correct:0,why:'Komponen-komponen tersebut dapat dirancang dan diuji secara terpisah.'},
 {topic:'Pengenalan Pola',q:'Piket Ana setiap Senin dan Rabu. Apa yang dapat disimpulkan?',a:['Ana piket setiap Jumat','Jadwalnya berpola mingguan','Ana tidak pernah piket','Jadwal selalu acak'],correct:1,why:'Jadwal berulang setiap minggu berdasarkan hari yang sama.'},
 {topic:'Algoritma',q:'Jika lampu lalu lintas merah, langkah algoritma yang tepat adalah ...',a:['Percepat kendaraan','Abaikan lampu','Berhenti dan tunggu lampu hijau','Mundur tanpa melihat'],correct:2,why:'Algoritma dapat memiliki kondisi: jika merah, maka berhenti.'},
 {topic:'Abstraksi',q:'Saat membuat daftar kontak, informasi penting adalah ...',a:['Warna dinding rumah','Ukuran sepatu','Makanan kesukaan','Nama dan nomor telepon'],correct:3,why:'Daftar kontak berfokus pada informasi yang dibutuhkan untuk menghubungi orang.'}
 ]
};
