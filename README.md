# MediScan AI 🩺

MediScan AI adalah sebuah purwarupa (prototype) aplikasi Telehealth ringan berbasis antarmuka web (HTML, CSS, Vanilla JS) yang berfungsi sebagai **Sistem Asesmen Diagnostik Awal**. Aplikasi ini menyimulasikan penggunaan *Artificial Intelligence* (AI) untuk mencocokkan gejala-gejala yang dikeluhkan pengguna dengan probabilitas penyakit medis awal.

Proyek ini dibuat untuk membuktikan kapabilitas *frontend engineering* digital di ranah Web Kesehatan tingkat modern dengan merombak UX biasa menjadi **sangat interaktif dan proaktif**, meski dibangun sepenuhnya tanpa framework (Vanilla).

---

## ✨ Fitur-Fitur Unggulan

- **🚀 AI Triage Form:** Formulir pemeriksaan klinis 3 langkah interaktif yang mengarahkan masukan dari pasien dengan sangat *seamless*.
- **🧠 Simulated NLP Auto-Detect:** Anda dapat mengetikkan teks bebas (contoh: *"saya sakit kepala dan mual"*). Secara *real-time*, algoritma JavaScript akan menyoroti elemen checkbox yang berkaitan agar otomatis terpilih. 
- **💬 Floating AI Assistant (Chatbot):** *Widget* percakapan responsif untuk simulasi pengalaman interaksi pengguna layaknya pasien berbicara dengan agen perawat AI.
- **📊 Diagnostic Probability Engine:** Pemrosesan logika pembobotan probabilitas berdasarkan kumpulan input gejala dan status riwayat. Hasilnya dikonversi menjadi persentase grafis yang elegan (Rendah / Sedang / Tinggi Risiko).
- **💾 Local Storage Persistence:** "Resume" yang mulus. Setelah di-simulasikan, hasil tetap aman untuk sementara berkat dukungan API Penyimpanan Lokal tanpa bergantung pada setelan *Database Backend*.
- **📄 Native PDF Report (Print Print-view):** Implementasi `@media print` terkonfigurasi. Memecah tampilan *dashboard* web yang penuh efek interaktif menjadi Dokumen Laporan Skrining Medis berwarna standar formal yang 100% PDF-ready!

## 🛠 Tumpukan Teknologi
- **Struktur:** HTML5 (Semantic & SEO Friendly)
- **Gaya:** CSS3 Modern Murni (Sistem CSS Variables *Theming*, Micro-Animations & @media Print Layout, CSS Grid Modules).
- **Logika Sistem:** JavaScript / ES6 Vanilla (*Algorithm weighting*, Form Mapping, DOM Manipulation).

## 🚀 Cara Menjalankan Secara Lokal

Sangat mudah dan langsung pakai. Tidak butuh konfigurasi *build-time*!

1. Unduh / *Clone* ke lokal mesin Anda:
   ```bash
   git clone https://github.com/USERNAME/tehealth-mediscan.git
   ```
2. Buka folder kerja proyek `tehealth-mediscan`.
3. Cukup lakukan **klik ganda pada file `index.html`** di *File Explorer* Anda untuk membukanya di browser (Chrome / Edge / Firefox).
   > **Pro Tip:** Untuk iterasi *coding* terbaik, gunakan Live Server pada editor pilihan (seperti ekstensi Visual Studio Code).

## ⚖️ Peringatan Penting (Disclaimer)

Repositori dan proyek aplikasi **MediScan AI** ini sebatas diciptakan untuk **KEPERLUAN EDUKASI DAN DEMONSTRASI RANCANG BANGUN UI/UX TELEKESEHATAN SAJA**. Kode program simulasi persentase diagnostik di `app.js` bersifat statis. Laporan ini tidak akan, dan tak disarankan untuk menggantikan observasi akurat dari para dokter medis. Segera fungsikan institusi penyedia fasilitas medik terdekat jika menderita indikasi gejala sungguhan!

---
Didesain untuk masa depan Kesehatan yang Mudah Diakses. 💡
