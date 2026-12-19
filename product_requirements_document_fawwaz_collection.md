# Product Requirements Document (PRD)

**Nama Proyek:** Fawwaz Collection — Web Aplikasi E-Commerce Katalog Batik  
**Versi Dokumen:** 1.2 (MVP Fase 1: Alur Pelanggan dan Admin Demo)
**Platform & Tech Stack:** React (Vite), JavaScript (JSX), Tailwind CSS, React Router  
**Cakupan Aplikasi:** Etalase pelanggan dan panel admin demo

---

## 1. Latar Belakang & Tujuan Produk

### 1.1 Latar Belakang (Problem Statement)

Toko batik fisik **Fawwaz Collection** yang berlokasi di **Lantai Dasar Blok H18 No. 3, Thamrin City** saat ini masih mengandalkan penjualan langsung secara konvensional di gerai fisik dan belum memiliki kehadiran digital (_online presence_) maupun toko daring di platform _marketplace_ seperti Shopee. Akibatnya, jangkauan pelanggan terbatas pada pengunjung lokasi fisik, serta proses penelusuran katalog motif batik dan pemesanan jarak jauh belum dapat dilakukan secara mandiri oleh calon pembeli.

### 1.2 Tujuan Produk (Product Objective)

Membangun aplikasi web _e-commerce_ mandiri yang berfungsi sebagai etalase digital resmi untuk **Fawwaz Collection**. Aplikasi ini bertujuan untuk:

1. **Digitalisasi Katalog:** Menyajikan 19 koleksi motif batik beserta informasi kategori, bahan, pilihan ukuran, dan estimasi harga dalam satu etalase web yang rapi.
2. **Alur Pemesanan Mandiri ke Konsultasi:** Memudahkan pelanggan dari luar area Thamrin City untuk menjelajahi katalog sebagai tamu. Login atau registrasi diperlukan sebelum menyimpan favorit atau memulai pembelian; setelah autentikasi berhasil, tindakan yang dipilih dilanjutkan. Pembeli dapat menentukan ukuran serta jumlah pesanan (melalui fitur _stepper_ `+` / `-`), lalu membawa ringkasan pesanan ke konsultasi WhatsApp resmi toko.
3. **Identitas Visual Konsisten:** Menghadirkan nuansa visual yang selaras dengan karakteristik gerai fisik menggunakan palet warna hangat (Terakota, Olive, dan Alabaster).

### 1.3 Sasaran Pengguna & Ruang Lingkup Fase

- **Fase 1, pelanggan:** Pengunjung dapat melihat katalog dan detail produk tanpa login. Login dan registrasi memakai tampilan bersama. Akun pelanggan dapat menyimpan favorit dan menggunakan keranjang; setelah autentikasi, aplikasi melanjutkan aksi yang tertunda. Akun dan data pelanggan bersifat sementara di memori halaman, sehingga hilang saat halaman dimuat ulang.
- **Fase 1, admin demo:** Akun pengelola demo yang didefinisikan di `src/service/adminStore.js` membuka `/admin`; akun hasil registrasi dan akun pelanggan membuka alur pelanggan. Admin dapat melihat ringkasan demo dan mengalokasikan stok varian ke ukuran melalui `/admin/stok`. Data admin dan sesi admin disimpan di `localStorage`. Fitur ini tidak memakai autentikasi server dan bukan pengelolaan toko produksi.
- **Di luar cakupan saat ini:** Admin belum dapat membuat atau mengubah katalog, mengelola pesanan nyata, memperbarui harga, atau melihat data pelanggan lintas sesi. Integrasi backend, autentikasi produksi, stok real-time, dan operasional pesanan masuk fase lanjutan.

---

## 2. Informasi Operasional & Ketentuan Toko

Data resmi berikut digunakan untuk mengisi konten pada halaman `/konsultasi`, `/bantuan`, `/informasi`, dan `Footer`:

- **Nama Toko:** Fawwaz Collection
- **Alamat Gerai Fisik:** Lantai Dasar Blok H18 No. 3, Thamrin City
- **Jam Operasional:** Setiap hari, pukul **07.30 – 17.00 WIB**

- **Alur Konfirmasi & Pembayaran:**
  - Pemesanan di web berakhir pada tahap **Konsultasi WhatsApp** untuk memastikan ketersediaan stok ukuran dan total biaya.
  - **Metode Pembayaran (Informasi di Halaman Bantuan & Footer):** QRIS (utama) serta transfer bank yang dikonfirmasi saat konsultasi.
  - **Opsi Pengiriman (Informasi di Halaman Bantuan & Footer):** JNE dan J&T Express (ongkos kirim dihitung dan disepakati melalui percakapan WhatsApp).

---

## 3. Data Katalog Produk (19 Motif Koleksi Wanita)

Untuk memenuhi standar etalase batik profesional serta menghindari teks _placeholder_ generik, berikut adalah struktur data 19 varian motif yang terbagi ke dalam 3 model utama dengan rentang harga estimasi **Rp200.000 – Rp600.000**:

### Kelompok 1: Blus Batik Doby Ritsleting Belakang (7 Varian)

_Deskripsi umum: Blus batik berbahan katun doby bertekstur timbul dengan potongan rapi dan ritsleting belakang._

1. **Blus Batik Doby Parang Sogan — Cokelat Klasik** (`Rp275.000`)
2. **Blus Batik Doby Sekar Jagad — Terakota** (`Rp285.000`)
3. **Blus Batik Doby Truntum — Hitam Emas** (`Rp295.000`)
4. **Blus Batik Doby Kawung — Marun** (`Rp275.000`)
5. **Blus Batik Doby Mega Mendung — Biru Indigo** (`Rp310.000`)
6. **Blus Batik Doby Sidomukti — Hijau Olive** (`Rp290.000`)
7. **Blus Batik Doby Lereng — Krem Gading** (`Rp265.000`)

### Kelompok 2: Tunik Kombinasi Batik Doby dan Toyobo (6 Varian)

_Deskripsi umum: Tunik potongan panjang memadukan motif batik doby dengan kain katun Toyobo polos yang adem dan jatuh._ 8. **Tunik Kombinasi Doby & Toyobo Parang Rusak — Mocca** (`Rp365.000`) 9. **Tunik Kombinasi Doby & Toyobo Buketan — Sage Green** (`Rp380.000`) 10. **Tunik Kombinasi Doby & Toyobo Ceplok — Navy** (`Rp375.000`) 11. **Tunik Kombinasi Doby & Toyobo Tambal — Bata Terakota** (`Rp390.000`) 12. **Tunik Kombinasi Doby & Toyobo Nitik — Abu Batu** (`Rp360.000`) 13. **Tunik Kombinasi Doby & Toyobo Wahyu Tumurun — Hitam Sogan** (`Rp410.000`)

### Kelompok 3: Kemeja Batik Kombinasi Kerah Rempel (6 Varian)

_Deskripsi umum: Kemeja batik modern dengan aksen kerah rempel feminin, cocok untuk busana kerja maupun acara semi-formal._ 14. **Kemeja Batik Kombinasi Kerah Rempel Sidoasih — Dusty Pink** (`Rp245.000`) 15. **Kemeja Batik Kombinasi Kerah Rempel Pamiluto — Cokelat Kopi** (`Rp255.000`) 16. **Kemeja Batik Kombinasi Kerah Rempel Udan Liris — Biru Langit** (`Rp250.000`) 17. **Kemeja Batik Kombinasi Kerah Rempel Gringsing — Kuning Kunyit** (`Rp260.000`) 18. **Kemeja Batik Kombinasi Kerah Rempel Sawunggaling — Merah Bata** (`Rp275.000`) 19. **Kemeja Batik Kombinasi Kerah Rempel Semen Rama — Hijau Botol** (`Rp265.000`)

_(Catatan: Untuk simulasi grosir/seragam atau paket koleksi khusus pada halaman inspirasi, rentang estimasi dapat mencapai Rp600.000 per paket sesuai konfirmasi toko)._

---

## 4. Arsitektur Halaman & User Flow

Aplikasi dibangun sebagai **Single Page Application (SPA)** menggunakan React Router dengan `HeaderNavbar` dan `Footer` yang persisten di seluruh rute.

**Jalur Tamu:**
`Beranda (/), koleksi, atau detail produk` → Menjelajahi produk tanpa login.

**Jalur Favorit dan Pembelian:**
Tamu menekan aksi favorit atau pembelian → Modal login/registrasi → Setelah berhasil, aplikasi melanjutkan aksi yang tertunda. Untuk pembelian: `Detail Produk` → Pilih ukuran (`S–XXL`) dan jumlah (`+` / `-`) → `Keranjang (/keranjang)` → `Ringkasan (/ringkasan)` → `Konsultasi WhatsApp (/konsultasi)`.

**Jalur Akun Bersama:**
`/akun` memakai form login dan registrasi yang sama untuk pelanggan dan admin demo. Login dengan akun pengelola demo mengarahkan pengguna ke `/admin`; akun pelanggan mengarah ke area pelanggan. Route admin tanpa sesi admin mengarahkan pengguna ke form login bersama.

Setelah login, header menampilkan sapaan **“Halo, `<nama pengguna>`”** di atas ikon pengguna.

| No  | Rute Usulan               | Tampilan & Alur Interaksi                                                                                                                                                                                                                                                                                                                       |
| :-- | :------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `/`                       | **Beranda:** Header → Hero editorial → Trust bar (toko fisik Thamrin City, foto asli, ecer/grosir) → Carousel 5 rekomendasi → 4 kartu kategori → Sorotan toko → Footer. CTA _Jelajahi Koleksi_ menggulir ke rekomendasi; _Lihat Semua_ menuju `/koleksi/wanita`; klik kartu produk membuka detail. Tamu yang menekan ikon hati melihat modal login/registrasi; setelah autentikasi, produk disimpan ke favorit. |
| 2   | `/koleksi/wanita`         | **Koleksi Wanita:** Menampilkan seluruh 19 motif dalam 3 kelompok berurutan (Blus [7], Tunik [6], Kemeja [6]). Klik kartu membuka detail. Aksi ikon hati memerlukan autentikasi; untuk tamu, modal login/registrasi ditampilkan dan aksi dilanjutkan setelah berhasil.                                                                                                                                 |
| 3   | `/pencarian`              | **Pencarian:** Menampilkan 3 pintasan kategori (_Blus Doby_, _Tunik Kombinasi_, _Kemeja Kerah Rempel_) yang mengarah ke `/koleksi/wanita`, serta 3 produk etalase unggulan menuju halaman detail masing-masing.                                                                                                                                 |
| 4   | `/produk/:variantId`      | **Detail Produk:** Galeri foto utama + strip thumbnail varian warna/motif. Pemilih ukuran `S–XXL` (default `M`) dan kontrol kuantitas (`-` / `+`, minimal `1`). Tamu yang menekan _Tambah ke Keranjang_ melihat modal login/registrasi; setelah berhasil, pilihan produk, ukuran, dan jumlah dilanjutkan ke keranjang. Pengguna yang sudah login langsung menambahkan pilihan ke `/keranjang`. Terdapat tautan _Zoom Detail Motif_ dan 5 rekomendasi produk terkait di bagian bawah. |
| 5   | `/produk/:variantId/zoom` | **Zoom Motif:** Tampilan penuh foto detail serat/motif batik beserta label warna. Tombol _Kembali_ mengembalikan pengguna ke `/produk/:variantId` tanpa mereset pilihan ukuran dan jumlah.                                                                                                                                                      |
| 6   | `/favorit`                | **Favorit:** Daftar motif yang disimpan pengguna yang sudah login. Tamu yang membuka rute ini melihat modal login/registrasi. Tombol _Lihat Detail_ menuju halaman produk, _Hapus_ menghapus item di tempat, dan _Lanjut Jelajahi Koleksi_ menuju `/koleksi/wanita`. Menampilkan pesan khusus saat kosong. |
| 7   | `/keranjang`              | **Keranjang:** Daftar item pilihan pengguna yang sudah login. Tamu yang membuka rute ini melihat modal login/registrasi. Daftar berisi motif, ukuran, estimasi harga satuan, tombol `-` / `+` untuk mengubah jumlah pembelian per model batik, dan tombol _Hapus_. Mengurangi jumlah dari `1` ke `0` akan menghapus baris item. Tombol _Tinjau Pilihan_ membuka `/ringkasan` (jika keranjang kosong, mengarah kembali ke `/koleksi/wanita`). |
| 8   | `/ringkasan`              | **Ringkasan Pesanan:** Tampilan _read-only_ daftar item, ukuran, jumlah, dan estimasi total sementara (dengan catatan konfirmasi toko). CTA _Konsultasikan Pesanan_ menuju `/konsultasi`; _Ubah Keranjang_ kembali ke `/keranjang`.                                                                                                             |
| 9   | `/konsultasi`             | **Konsultasi Toko:** Menampilkan alamat **Lantai Dasar Blok H18 No. 3, Thamrin City**, jam buka **07.30 – 17.00 WIB**, daftar informasi yang perlu disiapkan pembeli, serta tombol aktif **Hubungi via WhatsApp (`+62 813-8178-7487`)** yang otomatis menyertakan daftar pesanan dari keranjang.                                                |
| 10  | `/bantuan`                | **Bantuan:** Panduan ukuran (`S–XXL`), informasi pengiriman (**JNE & J&T Express**), panduan perawatan kain batik doby/toyobo, serta informasi pembayaran (**QRIS** & transfer via konfirmasi WA).                                                                                                                                              |
| 11  | `/akun`                   | **Akun:** Tamu dapat login atau mendaftar melalui tampilan bersama. Akun admin demo menuju `/admin`; akun pelanggan menuju alur pelanggan. Data sesi, favorit, dan keranjang pelanggan hanya hidup selama halaman terbuka.                                                                                                                                                                                                 |
| 12  | `/menu`                   | **Direktori Menu:** Peta navigasi lengkap seluruh halaman (Beranda, 4 Kategori, Konsultasi, Favorit, Keranjang, Akun, Bantuan).                                                                                                                                                                                                                 |
| 13  | `/koleksi/pria`           | **Inspirasi Batik Pria:** Halaman editorial foto koleksi pria dengan CTA menuju `/konsultasi`, `/koleksi/wanita`, atau `/`.                                                                                                                                                                                                                     |
| 14  | `/koleksi/setelan`        | **Inspirasi Setelan / One-Set:** Halaman editorial koleksi setelan dengan CTA menuju `/konsultasi`, `/koleksi/wanita`, atau `/`.                                                                                                                                                                                                                |
| 15  | `/koleksi/sarimbit`       | **Inspirasi Sarimbit & Seragam:** Halaman editorial untuk pesanan keluarga/seragam dengan CTA menuju `/konsultasi`.                                                                                                                                                                                                                             |
| 16  | `/informasi`              | **Privasi & Ketentuan:** Informasi penggunaan data pesanan untuk keperluan konsultasi WhatsApp dan ketentuan pemesanan toko.                                                                                                                                                                                                                    |
| 17  | `/admin`                  | **Ringkasan Admin Demo:** Menampilkan metrik dari state demo, status alokasi stok, dan rekomendasi yang terbit. Navigasi yang tersedia menuju ringkasan dan matriks stok. State pesanan demo kosong sampai ada data yang tersedia.                                                                                                                      |
| 18  | `/admin/stok`             | **Matriks Stok Admin Demo:** Menampilkan jumlah stok per varian dan ukuran S–XXL. Admin dapat mengalokasikan stok yang belum dibagi; validasi jumlah mencegah alokasi melebihi sisa. Perubahan disimpan di `localStorage` dan dapat dipulihkan ke data demo awal.                                                                                         |

---

## 5. Spesifikasi Komponen React (`src/components/`) & State

### 5.1 Struktur Komponen Modular

Seluruh komponen dipisah di dalam direktori `src/components/` dengan pembagian _props_ dan tanggung jawab berikut:

1. **`HeaderNavbar.jsx`**: Menampilkan bar pengumuman jam buka/lokasi, logo _Fawwaz Collection_, navigasi utama (_Pria, Wanita, Setelan, Sarimbit, Konsultasi_), serta ikon akses cepat (_Pencarian, Favorit, Keranjang, Akun_). Tamu yang memilih aksi favorit atau keranjang diminta login/registrasi. Setelah login, sapaan **“Halo, `<nama pengguna>`”** tampil di atas ikon pengguna. Badge keranjang menampilkan total unit (`cartCount`) dan disembunyikan saat `cartCount === 0`.
2. **`HomeHero.jsx` & `TrustBar.jsx`**: _Hero section_ editorial dan tiga pilar kepercayaan (_Gerai Fisik Thamrin City_, _Foto Real Pict_, _Melayani Ecer & Grosir_).
3. **`RecommendationsSection.jsx`**: Menampilkan 5 produk rekomendasi unggulan (mode _carousel_ 3 kartu terlihat di Beranda, dan mode grid 5 kartu produk terkait di halaman Detail).
4. **`CategoryTiles.jsx` & `StoreSpotlight.jsx`**: Empat kartu kategori koleksi dan blok sorotan gerai fisik **Fawwaz Collection (Lt. Dasar Blok H18 No. 3, Thamrin City)** dengan tombol CTA ke `/konsultasi`.
5. **`ProductGrid.jsx` & `ProductCard.jsx`**: Merender daftar katalog per kelompok (_Blus → Tunik → Kemeja_) menggunakan `.map()` dengan `key` unik. Setiap kartu menampilkan foto rasio `3:4`, nama lengkap motif & warna, kategori bahan, estimasi harga dalam Rupiah, serta tombol ikon hati untuk menyimpan favorit. Jika tamu menekan tombol hati, modal login/registrasi muncul dan penyimpanan dilanjutkan setelah berhasil. Jika daftar produk kosong, merender pesan _"Belum ada data Produk"_.
6. **`ProductGallery.jsx` & `MotifZoom.jsx`**: Galeri foto utama (`600 × 800 px`) beserta strip _thumbnail_ pemilihan varian motif dan halaman tampilan penuh untuk melihat detail serat kain.
7. **`ProductPurchaseForm.jsx` (`SizeSelector` + `QuantityStepper`)**: _Controlled component_ untuk memilih ukuran (`S–XXL`, default `M`) dan mengatur jumlah pembelian per model batik menggunakan tombol `-` dan `+` (minimal `1`). Jika tamu menekan _Tambah ke Keranjang_, modal login/registrasi muncul; setelah berhasil, pilihan produk, ukuran, dan jumlah yang tertunda dikirim ke state keranjang.
8. **`ProductDetailsAccordion.jsx`**: Panel buka/tutup (_accordion_) untuk detail bahan/deskripsi produk serta tautan menuju panduan ukuran dan pengiriman di `/bantuan`.
9. **`FavoritesList.jsx`**: Menampilkan daftar motif tersimpan milik pengguna yang sudah login dengan tombol _Lihat Detail_ dan _Hapus_, serta _empty state_ saat favorit kosong.
10. **`CartList.jsx` & `CartSummary.jsx`**:
    - `CartList`: Menampilkan setiap baris item di keranjang pengguna yang sudah login dilengkapi kontrol **`-` dan `+`** agar pembeli dapat menambah atau mengurangi kuantitas tiap model batik dengan bebas, tombol _Hapus_, serta tombol cepat menuju konsultasi.
    - `CartSummary`: Menampilkan ringkasan pesanan _read-only_ beserta estimasi total harga sementara sebelum dikonfirmasi via WhatsApp.
11. **`ConsultationPanel.jsx` & `InfoPageLayout.jsx`**: _Layout_ bersama untuk halaman informasi, panduan bantuan (`/bantuan`), dan panel konsultasi (`/konsultasi`) yang merangkai pesan otomatis ke WhatsApp `+62 813-8178-7487`.
12. **`Footer.jsx`**: Menampilkan tautan navigasi koleksi, bantuan, label metode pembayaran (**QRIS**), label kurir (**JNE, J&T Express**), alamat gerai Thamrin City, dan tautan informasi legal.
13. **`AdminLayout`, `AdminDashboardPage`, `AdminStockPage`, dan `adminStore.js`**: Panel admin demo dengan navigasi aktif ke ringkasan dan matriks stok, state kosong/error, alokasi stok per ukuran, serta penyimpanan demo melalui `localStorage`.

### 5.2 Manajemen State di `App.jsx`

- **Katalog publik:** Varian berstatus `PUBLISHED` dari state admin menjadi sumber katalog yang terlihat pelanggan; data awal berasal dari `INITIAL_CATALOG`.
- **`favoriteIds`**: Array berisi ID varian motif yang disimpan ke favorit (tanpa duplikasi).
- **`cartLines`**: Array objek `{ variantId, size, quantity }`. Menggunakan kunci gabungan `variantId + size` sehingga pembeli bisa memesan motif yang sama dalam ukuran berbeda maupun menambah jumlah unit (`quantity`) lewat tombol `+`.
- **Status autentikasi**: Menyimpan status login dan nama pengguna untuk mengatur akses favorit/keranjang serta menampilkan sapaan pada header.
- **Aksi tertunda**: Menyimpan maksud aksi tamu (menyimpan favorit atau menambahkan produk ke keranjang) agar dapat dilanjutkan setelah login atau registrasi berhasil.
- **State pelanggan:** Akun hasil registrasi, sesi pelanggan, favorit, dan keranjang berada di memori aplikasi dan tidak bertahan setelah reload.
- **State admin demo:** Produk, alokasi stok, log demo, dan sesi admin dibaca serta disimpan di `localStorage` oleh `adminStore.js`. Pembacaan dilakukan sinkron; kegagalan baca/tulis ditampilkan sebagai error dengan tindakan pemulihan data demo.
- **Derived State:** `cartCount` (total seluruh `quantity` di `cartLines`), `isCartEmpty`, dan `isFavoritesEmpty` dihitung langsung dari array sumber.

---

## 6. Design Tokens & Standar UI (Tailwind CSS)

### 6.1 Palet Warna Semantik

Konfigurasi pada `tailwind.config.js`:

- `brand-primary`: `#9E472A` (Terakota — tombol CTA utama, tautan aktif, aksen editorial)
- `brand-primary-hover`: `#7E361E` (Terakota gelap untuk status _hover_)
- `brand-secondary`: `#5C6B4D` (Olive — tombol aksi Konsultasi / WhatsApp)
- `bg-primary`: `#FAF8F5` (Alabaster — latar belakang utama halaman)
- `bg-surface`: `#EFECE8` (Permukaan sekunder, kartu netral, latar ukuran habis)
- `border-subtle`: `#E2DDD7` (Garis pemisah / _divider_ dan _border_ kartu)
- `text-primary`: `#1C1C1C` (Teks utama, latar footer gelap, tombol ukuran terpilih)
- `text-secondary`: `#5E5A56` (Teks deskripsi dan metadata)
- `accent-gold`: `#D99B26` (Aksen emas & _badge_ pilihan toko `#EBD7AF` / teks `#5A3B10`)

### 6.2 Tipografi

- **`font-display` (`Playfair Display`):** Hero H1 (`60px`), Judul Halaman (`44–48px`), Judul Section (`30–40px`), Judul Kategori (`24px`), Caption Editorial Italic (`15–16px`).
- **`font-sans` (`Inter`):** Navigasi & Tombol (`13–14px`), Body Text (`14–16px`), Harga Detail (`28px Semi Bold`), Harga Kartu (`14px Semi Bold`).

### 6.3 Geometri & Responsivitas

- **Kontainer Utama:** Lebar maksimal `1296px` (pada acuan kanvas _desktop_ `1440px` dengan margin `72px`).
- **Grid Katalog:** 4 kolom (`306px` per kartu, `gap-6` / `24px`) pada layar _desktop_, beradaptasi ke 2–3 kolom pada layar tablet, dan 1–2 kolom pada layar _mobile_.
- **Rasio & Sudut Gambar:** Foto kartu katalog rasio `3:4` (`rounded-3xl` / `24px`), foto utama detail produk rasio `3:4` (`rounded-[32px]`), tombol ukuran `60 × 48 px` (`rounded-xl`), dan tombol CTA utama berbentuk pil (`rounded-full`, tinggi `52–56px`).

---

## 7. Kriteria Penerimaan (Acceptance Criteria) MVP

1. Pengunjung dapat menelusuri seluruh 19 motif batik pada `/koleksi/wanita`, membuka halaman detail dan `/zoom`, lalu kembali tanpa kehilangan pilihan ukuran dan jumlah.
2. Tamu hanya dapat melihat katalog dan detail produk. Aksi favorit, akses ke `/favorit` atau `/keranjang`, dan tindakan untuk memulai pembelian memerlukan login atau registrasi.
3. Jika tamu menekan aksi favorit atau memulai pembelian, modal login/registrasi muncul. Setelah autentikasi berhasil, aplikasi melanjutkan aksi yang tertunda, termasuk pilihan produk, ukuran, dan jumlah.
4. Setelah login, header menampilkan sapaan **“Halo, `<nama pengguna>`”** di atas ikon pengguna.
5. Pengguna yang sudah login dapat menambah atau mengurangi kuantitas pembelian per model batik menggunakan tombol **`+` dan `-`** di halaman Detail Produk maupun Keranjang (`/keranjang`), dengan _badge_ jumlah unit pada header yang otomatis terbarui.
6. Mengurangi jumlah dari `1` ke `0` di keranjang akan menghapus item tersebut dan menampilkan tampilan kosong jika seluruh item dihapus.
7. Menyimpan dan menghapus produk di `/favorit` berjalan tanpa duplikasi dan menampilkan pesan khusus saat kosong.
8. Halaman `/ringkasan` menampilkan daftar motif, ukuran, jumlah, dan estimasi harga dengan akurat, lalu tombol konsultasi pada `/konsultasi` mengarahkan pembeli ke WhatsApp resmi **Fawwaz Collection (`+62 813-8178-7487`)** beserta rincian pesanan.
9. Pengunjung dapat membuka katalog tanpa login. Login atau registrasi dari form bersama membedakan role: akun pengelola demo membuka `/admin`, sedangkan akun pelanggan tetap pada alur pelanggan.
10. Aksi favorit dan tambah keranjang yang memicu form login dapat dilanjutkan setelah pelanggan berhasil login atau mendaftar. Jumlah keranjang tidak dapat melebihi stok varian.
11. `/admin` dan `/admin/stok` hanya dapat dibuka dengan sesi admin demo. Admin dapat melihat state kosong atau error, mereset data demo yang rusak, dan mengalokasikan stok tanpa melebihi jumlah belum dialokasikan.
12. Data admin tersimpan lokal di browser; sesi, akun, favorit, dan keranjang pelanggan tidak persisten setelah reload. Admin demo tidak dianggap sebagai autentikasi atau backend produksi.
