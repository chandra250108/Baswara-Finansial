# Baswara Fin

Baswara Fin adalah sistem informasi manajemen keuangan pribadi. Project ini dibuat untuk memenuhi Tugas Minggu 1 WAD (Fase Frontend).

## Cara Menjalankan Project
1. Buka folder project ini di terminal.
2. Jalankan `npm install` (jika folder `node_modules` belum ada).
3. Jalankan `npm run dev` untuk menjalankan proses compile Tailwind.
4. Buka file `index.html` langsung di browser (saya menyarankan pakai ekstensi "Live Server" di VS Code agar lebih mudah).

---

## Catatan Tugas Minggu 1

### 1. Tag HTML yang Dipakai dan Fungsinya
Di dalam file `index.html`, saya menggunakan beberapa tag semantik agar struktur web lebih rapi dan mudah dibaca:
*   `<header>` : Untuk membungkus bagian atas web (berisi logo dan menu).
*   `<nav>` : Untuk membungkus daftar menu navigasi.
*   `<main>` : Sebagai wadah utama dari seluruh konten halaman.
*   `<section>` : Untuk membagi konten di dalam `<main>` menjadi beberapa bagian (misalnya section ringkasan dan section tabel riwayat).
*   `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` : Untuk menyusun data riwayat transaksi agar rapi dalam bentuk tabel.
*   `<footer>` : Untuk membungkus bagian bawah web.

### 2. Properti CSS (Tailwind) untuk Header dan Footer
Karena saya menggunakan Tailwind CSS, saya memanfaatkan *utility classes* untuk menyusun layout:
*   **Header:** 
    *   `flex`, `justify-between`, dan `items-center` untuk membuat logo tetap di kiri dan menu di kanan, sejajar secara vertikal.
    *   `sticky top-0` agar header tetap menempel di atas layar saat di-scroll.
*   **Footer:**
    *   `flex`, `flex-col md:flex-row`, dan `justify-between` agar ketiga bagian (logo, penjelasan, info) bisa berjejer ke samping di layar laptop, tapi tetap rapi kalau dibuka di HP.
    *   `border-t` untuk memberikan garis pemisah di atas footer.
    *   `mt-auto` agar footer selalu menempel di paling bawah halaman.

### 3. Kesulitan dan Cara Mengatasinya
*   **Tailwind CSS tidak muncul (tampilan polos):** 
    *   *Kesulitan:* Saat pertama kali membuka `index.html` di browser, semua desain dan warna hilang, hanya menyisakan teks biasa.
    *   *Solusi:* Ternyata file CSS hasil compile Tailwind belum terhubung dengan benar. Saya memperbaiki baris ke-6 di `index.html` dengan mengubah link menjadi `<link href="dist/output.css" rel="stylesheet">`. Setelah itu, desain langsung muncul.
*   **Error PowerShell saat `npm install`:**
    *   *Kesulitan:* Windows memblokir perintah `npm` karena masalah *Execution Policy*.
    *   *Solusi:* Saya mengubah pengaturan dengan menjalankan perintah `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` di terminal, lalu `npm install` berjalan lancar.