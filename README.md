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

## Sebelum mengumpulkan tugas

- Pastikan riwayat GitHub berisi setidaknya dua commit.
- Commit dan push perubahan akhir setelah diperiksa.
- Ambil screenshot aplikasi pada `localhost:5173`, termasuk bukti tampilan awal dan interaksi akhir.
