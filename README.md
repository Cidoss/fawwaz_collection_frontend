# Fawwaz Collection

Katalog batik untuk melihat produk dan menjalankan alur belanja sederhana. Entitas utama aplikasi adalah **Produk**.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Struktur React

- `src/App.jsx`: state katalog produk, favorit, keranjang, dan sesi demo.
- `src/components/`: komponen tampilan, form, daftar, dan kartu produk.
- `src/data/`: data katalog dan konten toko.
- `src/pages/`: halaman katalog, detail produk, pencarian, keranjang, dan lainnya.

## Interaksi tugas React

- Daftar produk disimpan sebagai array state di `App.jsx`.
- Produk ditampilkan dengan `.map()` dan key berdasarkan ID produk.
- `AddProductForm.jsx` disimpan sebagai komponen terkontrol untuk pengembangan fitur admin. Form ini tidak ditampilkan di katalog publik.
- Jika katalog kosong, halaman menampilkan pesan `Belum ada data Produk`.
- Akun demo, favorit, dan keranjang hanya tersimpan selama halaman terbuka. Data tersebut akan kembali ke kondisi awal setelah halaman dimuat ulang.

Foto produk baru memakai foto contoh dari katalog. Ganti foto dengan gambar produk yang sesuai sebelum aplikasi dipublikasikan.

## Pemeriksaan lokal

```bash
npm run lint
npm run build
```

## Ajax dan konsumsi API

 Halaman **Beranda** mendapat bagian “Kenali ragam motif batik” yang menampilkan artikel Wikipedia Indonesia tentang motif batik. Bagian ini menjadi referensi tambahan bagi pengunjung yang ingin mengenal motif dan tradisi batik lebih jauh, dengan tautan untuk membuka artikel lengkap di Wikipedia.

Saat katalog dan referensi sedang dimuat, Beranda menampilkan indikator loading. Jika permintaan referensi gagal, Beranda menampilkan pesan error dan tombol **Coba Lagi**. Katalog dan bagian Beranda lainnya tetap dapat digunakan.

- **Endpoint:** Wikipedia Indonesia Action API, `https://id.wikipedia.org/w/api.php` dengan parameter pencarian `motif batik`. Endpoint ini gratis, tidak memerlukan akun, dan hasilnya relevan dengan katalog batik.
- **Pemanggilan:** `fetchBatikReferences()` di `src/service/api.js` mengirim permintaan menggunakan `fetch()`, memeriksa status HTTP, lalu mengubah hasil menjadi daftar artikel.
- **State API :** beranda langsung memanggil `fetchBatikReferences()` saat dibuka. Satu layar loading mencakup pemuatan katalog dan API, lalu beralih ke halaman setelah keduanya selesai. Daftar artikel tampil di `BatikReferences`, atau pesan error dengan tombol **Coba Lagi** muncul jika request API gagal.
- **Loader awal aplikasi:** fallback HTML/CSS di `index.html` tampil sebelum React aktif. Ini terpisah dari state request API di atas.
- **Render daftar:** judul dan ringkasan artikel dirender memakai `.map()` dengan `pageid` sebagai key unik. Tautan mengarah ke artikel Wikipedia terkait.
- **Katalog produk:** tetap memakai data katalog lokal; jika API referensi gagal, katalog dan bagian beranda lainnya tetap dapat digunakan.


