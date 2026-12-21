# Fawwaz Collection — Frontend

Fawwaz Collection adalah toko batik fisik di Lantai Dasar Blok H18 No. 3, Thamrin City, yang selama ini hanya berjualan langsung di gerai. Aplikasi web ini menjadi etalase digital resmi toko: pelanggan dari luar Thamrin City dapat menjelajahi 19 motif batik koleksi wanita, memilih ukuran, lalu memesan dan mengonfirmasi lewat WhatsApp. Pengelola toko dapat mengatur produk, stok, dan pesanan melalui panel admin.

Data produk, stok, pesanan, akun, keranjang, dan favorit diambil dari backend NestJS + PostgreSQL (`fawwaz_collection_Backend`).

---

## Desain

**Konsep.** Tampilan dibuat hangat dan editorial agar terasa selaras dengan suasana gerai batik fisik: banyak ruang kosong, foto produk asli sebagai fokus utama, dan tombol berbentuk pil yang mudah ditekan di layar sentuh.

**Palet warna.**

| Warna | Kode | Dipakai untuk |
|---|---|---|
| Terakota | `#9E472A` | Tombol utama, tautan aktif, aksen judul |
| Olive | `#5C6B4D` | Tombol konsultasi dan WhatsApp |
| Alabaster | `#FAF8F5` | Latar belakang halaman |
| Abu hangat | `#EFECE8` | Kartu, panel, ukuran yang habis |
| Hitam arang | `#1C1C1C` | Teks utama, footer, ukuran terpilih |
| Emas | `#D99B26` | Lencana "Pilihan Toko" |

**Tipografi.** *Playfair Display* untuk judul agar terkesan klasik dan elegan, *Inter* untuk teks, tombol, dan harga agar mudah dibaca.

**Tata letak dan responsif.** Lebar konten maksimal 1296px. Grid katalog 4 kolom di desktop, 2–3 kolom di tablet, dan 1–2 kolom di HP. Foto produk berasio 3:4 dengan sudut membulat. Di HP, navigasi dipindah ke menu hamburger, dan tabel admin berubah menjadi daftar ringkas.

**Status tampilan.** Setiap halaman yang memuat data punya tampilan *loading*, pesan *error* dengan tombol **Coba Lagi**, dan pesan khusus saat data kosong.

---

## Fitur Pelanggan

**Beranda (`/`)**
Hero editorial, tiga pilar kepercayaan toko, carousel 5 produk **Pilihan Toko**, kartu kategori, sorotan gerai, dan referensi artikel motif batik dari Wikipedia Indonesia.

**Koleksi Wanita (`/koleksi/wanita`)**
Seluruh motif dalam tiga kelompok: Blus Batik Doby, Tunik Kombinasi Doby dan Toyobo, serta Kemeja Kerah Rempel. Hanya produk berstatus *terbit* yang tampil.

**Detail Produk (`/produk/:id`)**
Galeri foto, zoom motif, dan pemilih ukuran S–XXL yang menampilkan **stok tiap ukuran**. Ukuran yang habis ditandai coret. Jumlah pembelian diatur dengan `−` dan `+`, dibatasi stok ukuran yang dipilih.

**Akun (`/akun`)**
Login dan registrasi ke backend. Tamu bebas melihat katalog, tetapi perlu login untuk menyimpan favorit atau membeli; setelah login, aksi yang tertunda otomatis dilanjutkan. Sesi tetap aktif walau halaman dimuat ulang. Halaman akun juga menampilkan **Pesanan Saya** beserta statusnya, dan pesanan yang masih *Baru* bisa dibatalkan sendiri.

**Favorit (`/favorit`) dan Keranjang (`/keranjang`)**
Tersimpan di database per akun, jadi tidak hilang saat halaman dimuat ulang, logout, atau berganti perangkat. Jumlah di keranjang tidak bisa melebihi stok ukuran.

**Checkout (`/checkout`)**
Nama, nomor WhatsApp (terisi otomatis dari akun), alamat, catatan, dan pilihan JNE REG atau JNE YES. Pesanan disimpan ke database dengan nomor seperti `ORD-20261220-0001`, lalu pelanggan diarahkan ke WhatsApp toko dengan rincian pesanan yang terisi otomatis.

**Konsultasi dan halaman informasi**
Konsultasi WhatsApp (`/cs`), inspirasi koleksi Pria, Setelan, dan Sarimbit, Bantuan, Privasi dan Ketentuan, serta Menu.

---

## Fitur Admin

Login memakai akun pengelola melalui form akun yang sama, lalu otomatis masuk ke `/admin`. Ada dua role pengelola:

| Fitur | Admin | Owner |
|---|---|---|
| Ringkasan, matriks stok, proses pesanan | ✅ | ✅ |
| Tambah dan ubah produk | ✅ | ✅ |
| Melihat dan mengisi harga modal | ❌ | ✅ |
| Menghapus produk | ❌ | ✅ |

**Ringkasan (`/admin`)**: omzet dari pesanan selesai, pesanan baru, unit terjual, jumlah pelanggan terdaftar, total stok, ukuran yang stoknya menipis, dan produk Pilihan Toko.

**Produk (`/admin/produk`)**: daftar produk dengan pencarian dan filter status, form tambah/ubah, serta hapus dengan konfirmasi. Kesalahan dari server ditampilkan langsung di form.

**Matriks Stok (`/admin/stok`)**: membagikan stok baru ke tiap ukuran S–XXL sebelum bisa dibeli pelanggan.

**Pesanan (`/admin/pesanan`)**: filter status, detail pesanan, perpindahan status **Baru → Diproses → Dikirim → Selesai**, pencatatan nomor resi, dan pembatalan dengan stok yang otomatis kembali.

---

## Autentikasi & Keamanan di Frontend

- Setelah login, **JWT** dari backend disimpan di browser dan otomatis dilampirkan sebagai header `Authorization: Bearer <token>` pada setiap request (`src/service/api.js`).
- Jika backend membalas **401** (token kedaluwarsa atau tidak valid), token dihapus dan pengguna diminta login ulang.
- Pesan dari backend seperti **429** (terlalu banyak percobaan login) ditampilkan di form login.
- Tidak ada password atau akun yang ditulis di kode frontend; semua pengecekan dilakukan di backend.
- React selalu menampilkan data sebagai teks biasa (tanpa `dangerouslySetInnerHTML`), sehingga data dari pengguna tidak bisa dijalankan sebagai script (mitigasi XSS).

---

## Testing & Optimisasi Performa

**Unit test** (Vitest, pola Arrange-Act-Assert), jalankan dengan `npm test`:

| Fungsi | File test | Yang diuji |
|---|---|---|
| `getAddableQuantity()` | `src/utils/stock.test.js` | sisa stok yang bisa masuk keranjang, gak pernah minus, data rusak tetap aman |
| `toProductPayload()` | `src/utils/productForm.test.js` | trim teks, konversi angka, harga modal cuma untuk Owner, field kosong gak dikirim |
| `formatRupiah()` | `src/data/formatRupiah.test.js` | format ribuan, pembulatan, input bukan angka jadi Rp 0 |

**Optimisasi yang diterapkan:**
- **Gambar**: logo 6,6 MB diganti WebP 14 KB sesuai ukuran tampil, favicon terpisah, foto besar dikecilkan, dan `loading="lazy"` untuk gambar di bawah layar.
- **Debounce pencarian**: filter jalan 300 ms setelah berhenti mengetik (`src/hooks/useDebouncedValue.js`).
- **Muat lebih banyak**: katalog tampil 4 produk per kelompok dan pencarian 8 produk dulu (`src/hooks/useLoadMore.js`).
- **Code splitting**: halaman selain beranda, termasuk panel admin, baru diunduh saat dibuka (`React.lazy`).

Screenshot hasil test, skor Lighthouse sebelum/sesudah, serta tampilan mobile dan desktop ada di `docs/screenshots`.

---

## Fitur AI

| Fitur | Siapa | Cara kerja |
|---|---|---|
| **Temukan produk yang sesuai dengan dirimu** (beranda) | Pelanggan yang login | Pelanggan menulis tinggi, berat, dan selera. AI membaca profilnya dan memilih produk, backend menghitung ukuran dari tabel ukuran toko. Hasil tidak otomatis masuk keranjang: pelanggan sendiri yang memilih ukuran lalu menekan **Tambah ke keranjang**. |
| **Rekomendasi AI Hari Ini** (dashboard admin) | Owner & admin | Admin menulis tren yang sedang dilihat, AI mengusulkan produk beserta alasan dan data stok/penjualan aslinya. Admin mencentang produk yang cocok lalu menekan **Setujui**, baru Pilihan Toko di beranda berubah. |

- Frontend tidak menyimpan API key apa pun, cukup memanggil backend dengan token login (`src/service/api.js`).
- Pesan error dari backend (layanan AI mati, kuota habis, input tidak valid) ditampilkan langsung di kartu.
- Komponen: `src/components/home/AiProductFinder.jsx` dan `src/components/admin/AiRecommendationCard.jsx`.
