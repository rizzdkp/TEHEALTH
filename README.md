# TEHEALTH (MediScan AI) 🩺

Sebuah web aplikasi sederhana (prototype) untuk keperluan simulasi asesmen kesehatan atau skrining awal berbasis gejala. Web ini dibuat murni menggunakan HTML, CSS, dan JavaScript (Vanilla JS, tanpa framework). 

Tujuan dari project ini adalah untuk belajar dan mendemonstrasikan bagaimana antarmuka web (UI/UX) di bidang kesehatan bisa dibuat interaktif, rapi, dan gampang dipakai oleh siapa aja.

## Fitur-fitur 🚀

- **Formulir Asesmen 3 Langkah:** Pengguna bisa mengisi data diri, mencentang gejala yang dialami, dan ngasih detail keluhan secara berurutan.
- **Deteksi Gejala Otomatis (Simple NLP):** Kalau kamu ngetik keluhan di kolom "Catatan Tambahan" (misalnya: *"saya lagi pusing dan mual banget"*), sistem bakalan mendeteksi kata kuncinya dan otomatis nge-centang gejala yang terkait di form.
- **Floating Chatbot UI:** Ada simulasi chatbot AI mini di pojok kanan bawah buat ngebantu nyari tahu keluhan awal.
- **Prediksi Hasil (Simulasi):** Menampilkan probabilitas penyakit apa yang mungkin lagi dialami beserta rekomendasi tindakan lanjutannya (risiko rendah, sedang, atau tinggi).
- **History via Local Storage:** Hasil asesmen terakhir bakal otomatis kesimpen di browser lokal kamu. Buka aja webnya lagi, nanti ada notifikasi buat liat hasil yang kemarin.
- **Cetak Laporan Rapi (PDF Ready):** Kalau klik "Cetak Hasil", desainnya otomatis berubah jadi format laporan resmi medis berkat konfigurasi *print layout*.

## Cara Jalanin Web-nya 🛠️

Karena nggak pakai framework sama sekali, ranning web ini gampang banget tanpa perlu install NPM dan yang ribet-ribet.
1. Download / clone repo ini ke komputer kamu.
2. Buka folder repo-nya.
3. Langsung klik dua kali / drag-and-drop file `index.html` ke Google Chrome, Edge, atau Firefox.
*(Paling enak sih jalankan menggunakan extension **Live Server** di VS Code).*

> **Disclaimer Penting!** ⚠️  
> Ini cuma project portfolio/prototype aja, logika diagnostiknya sekadar simulasi pakai data dummy di JavaScript dan BUKAN "AI" beneran (bukan hasil riset medis asli). **Dilarang keras menggunakan web ini sebagai rujukan medis sungguhan ya.** Kalau ngerasa kurang sehat, lebih baik langsung konsultasi ke puskesmas, klinik, atau dokter ahlinya. 
