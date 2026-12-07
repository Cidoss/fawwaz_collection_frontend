# Product Requirements Document (PRD)
**Nama Proyek:** Fawwaz Collection — Web Aplikasi E-Commerce Katalog Batik  
**Versi Dokumen:** 1.0 (MVP Fase 1 — Alur Pembeli)  
**Platform & Tech Stack:** React (Vite), JavaScript (JSX), Tailwind CSS, React Router  
**Cakupan Desain:** 16 tampilan *desktop* (1440 px) + 1 papan referensi komponen  

---

## 1. Latar Belakang & Tujuan Produk

### 1.1 Latar Belakang (Problem Statement)
Toko batik fisik **Fawwaz Collection** yang berlokasi di **Lantai Dasar Blok H18 No. 3, Thamrin City** saat ini masih mengandalkan penjualan langsung secara konvensional di gerai fisik dan belum memiliki kehadiran digital (*online presence*) maupun toko daring di platform *marketplace* seperti Shopee. Akibatnya, jangkauan pelanggan terbatas pada pengunjung lokasi fisik, serta proses penelusuran katalog motif batik dan pemesanan jarak jauh belum dapat dilakukan secara mandiri oleh calon pembeli.

### 1.2 Tujuan Produk (Product Objective)
Membangun aplikasi web *e-commerce* mandiri yang berfungsi sebagai etalase digital resmi untuk **Fawwaz Collection**. Aplikasi ini bertujuan untuk:
1. **Digitalisasi Katalog:** Menyajikan 19 koleksi motif batik beserta informasi kategori, bahan, pilihan ukuran, dan estimasi harga dalam satu etalase web yang rapi.
2. **Alur Pemesanan Mandiri ke Konsultasi:** Memudahkan pelanggan dari luar area Thamrin City untuk memilih motif, menentukan ukuran serta jumlah pesanan (melalui fitur *stepper* `+` / `-`), menyimpan favorit, lalu membawa ringkasan pesanan langsung ke konsultasi WhatsApp resmi toko.
3. **Identitas Visual Konsisten:** Menghadirkan nuansa visual yang selaras dengan karakteristik gerai fisik menggunakan palet warna hangat (Terakota, Olive, dan Alabaster).

### 1.3 Sasaran Pengguna & Ruang Lingkup Fase
* **Fase 1 (MVP Saat Ini — Pelanggan / Pembeli):** Konsumen ritel maupun pembeli grosir/seragam luar kota yang ingin melihat katalog motif batik terbaru, menyimpan favorit, mengatur kuantitas pilihan, dan berkonsultasi via WhatsApp sebelum pembayaran.
* **Fase 2 (Pengembangan Lanjutan / Integrasi Backend):** **Pemilik Toko / Admin (Tante)** untuk mengelola stok secara *real-time*, memperbarui harga pasti, serta mengatur produk rekomendasi harian.

---

## 2. Informasi Operasional & Ketentuan Toko

Data resmi berikut digunakan untuk mengisi konten pada halaman `/konsultasi`, `/bantuan`, `/informasi`, dan `Footer`:

* **Nama Toko:** Fawwaz Collection
* **Alamat Gerai Fisik:** Lantai Dasar Blok H18 No. 3, Thamrin City
* **Jam Operasional:** Setiap hari, pukul **07.30 – 17.00 WIB**
* **Nomor WhatsApp Resmi:** `+62 813-8178-7487` (tautan langsung `https://wa.me/6281381787487` dengan *pre-filled text* berisi ringkasan pesanan)
* **Alur Konfirmasi & Pembayaran:**
  * Pemesanan di web berakhir pada tahap **Konsultasi WhatsApp** untuk memastikan ketersediaan stok ukuran dan total biaya.
  * **Metode Pembayaran (Informasi di Halaman Bantuan & Footer):** QRIS (utama) serta transfer bank yang dikonfirmasi saat konsultasi.
  * **Opsi Pengiriman (Informasi di Halaman Bantuan & Footer):** JNE dan J&T Express (ongkos kirim dihitung dan disepakati melalui percakapan WhatsApp).

---

## 3. Data Katalog Produk (19 Motif Koleksi Wanita)

Untuk memenuhi standar etalase batik profesional serta menghindari teks *placeholder* generik, berikut adalah struktur data 19 varian motif yang terbagi ke dalam 3 model utama dengan rentang harga estimasi **Rp200.000 – Rp600.000**:

### Kelompok 1: Blus Batik Doby Ritsleting Belakang (7 Varian)
*Deskripsi umum: Blus batik berbahan katun doby bertekstur timbul dengan potongan rapi dan ritsleting belakang.*
1. **Blus Batik Doby Parang Sogan — Cokelat Klasik** (`Rp275.000`)
2. **Blus Batik Doby Sekar Jagad — Terakota** (`Rp285.000`)
3. **Blus Batik Doby Truntum — Hitam Emas** (`Rp295.000`)
4. **Blus Batik Doby Kawung — Marun** (`Rp275.000`)
5. **Blus Batik Doby Mega Mendung — Biru Indigo** (`Rp310.000`)
6. **Blus Batik Doby Sidomukti — Hijau Olive** (`Rp290.000`)
7. **Blus Batik Doby Lereng — Krem Gading** (`Rp265.000`)

### Kelompok 2: Tunik Kombinasi Batik Doby dan Toyobo (6 Varian)
*Deskripsi umum: Tunik potongan panjang memadukan motif batik doby dengan kain katun Toyobo polos yang adem dan jatuh.*
8. **Tunik Kombinasi Doby & Toyobo Parang Rusak — Mocca** (`Rp365.000`)
9. **Tunik Kombinasi Doby & Toyobo Buketan — Sage Green** (`Rp380.000`)
10. **Tunik Kombinasi Doby & Toyobo Ceplok — Navy** (`Rp375.000`)
11. **Tunik Kombinasi Doby & Toyobo Tambal — Bata Terakota** (`Rp390.000`)
12. **Tunik Kombinasi Doby & Toyobo Nitik — Abu Batu** (`Rp360.000`)
13. **Tunik Kombinasi Doby & Toyobo Wahyu Tumurun — Hitam Sogan** (`Rp410.000`)

### Kelompok 3: Kemeja Batik Kombinasi Kerah Rempel (6 Varian)
*Deskripsi umum: Kemeja batik modern dengan aksen kerah rempel feminin, cocok untuk busana kerja maupun acara semi-formal.*
14. **Kemeja Batik Kombinasi Kerah Rempel Sidoasih — Dusty Pink** (`Rp245.000`)
15. **Kemeja Batik Kombinasi Kerah Rempel Pamiluto — Cokelat Kopi** (`Rp255.000`)
16. **Kemeja Batik Kombinasi Kerah Rempel Udan Liris — Biru Langit** (`Rp250.000`)
17. **Kemeja Batik Kombinasi Kerah Rempel Gringsing — Kuning Kunyit** (`Rp260.000`)
18. **Kemeja Batik Kombinasi Kerah Rempel Sawunggaling — Merah Bata** (`Rp275.000`)
19. **Kemeja Batik Kombinasi Kerah Rempel Semen Rama — Hijau Botol** (`Rp265.000`)

*(Catatan: Untuk simulasi grosir/seragam atau paket koleksi khusus pada halaman inspirasi, rentang estimasi dapat mencapai Rp600.000 per paket sesuai konfirmasi toko).*

---

## 4. Arsitektur Halaman & User Flow

Aplikasi dibangun sebagai **Single Page Application (SPA)** menggunakan React Router dengan `HeaderNavbar` dan `Footer` yang persisten di seluruh rute.

**Jalur Utama Pembeli:**  
`Beranda (/)` → `Koleksi Wanita (/koleksi/wanita)` atau `Rekomendasi` → `Detail Produk (/produk/:variantId)` → Pilih motif, ukuran (`S–XXL`), & atur jumlah (`+` / `-`) → `Keranjang (/keranjang)` → `Ringkasan (/ringkasan)` → `Konsultasi WhatsApp (/konsultasi)`.

| No | Rute Usulan | Tampilan & Alur Interaksi |
| :--- | :--- | :--- |
| 1 | `/` | **Beranda:** Header → Hero editorial → Trust bar (toko fisik Thamrin City, foto asli, ecer/grosir) → Carousel 5 rekomendasi → 4 kartu kategori → Sorotan toko → Footer. CTA *Jelajahi Koleksi* menggulir ke rekomendasi; *Lihat Semua* menuju `/koleksi/wanita`; klik kartu produk membuka detail; klik ikon hati menyimpan ke favorit. |
| 2 | `/koleksi/wanita` | **Koleksi Wanita:** Menampilkan seluruh 19 motif dalam 3 kelompok berurutan (Blus [7], Tunik [6], Kemeja [6]). Klik kartu membuka detail; klik hati menyimpan ke `/favorit`. |
| 3 | `/pencarian` | **Pencarian:** Menampilkan 3 pintasan kategori (*Blus Doby*, *Tunik Kombinasi*, *Kemeja Kerah Rempel*) yang mengarah ke `/koleksi/wanita`, serta 3 produk etalase unggulan menuju halaman detail masing-masing. |
| 4 | `/produk/:variantId` | **Detail Produk:** Galeri foto utama + strip thumbnail varian warna/motif. Pemilih ukuran `S–XXL` (default `M`) dan kontrol kuantitas (`-` / `+`, minimal `1`). Tombol *Tambah ke Keranjang* menyimpan pilihan dan mengarahkan ke `/keranjang`. Terdapat tautan *Zoom Detail Motif* dan 5 rekomendasi produk terkait di bagian bawah. |
| 5 | `/produk/:variantId/zoom` | **Zoom Motif:** Tampilan penuh foto detail serat/motif batik beserta label warna. Tombol *Kembali* mengembalikan pengguna ke `/produk/:variantId` tanpa mereset pilihan ukuran dan jumlah. |
| 6 | `/favorit` | **Favorit:** Daftar motif yang disimpan pengguna. Tombol *Lihat Detail* menuju halaman produk, *Hapus* menghapus item di tempat, dan *Lanjut Jelajahi Koleksi* menuju `/koleksi/wanita`. Menampilkan pesan khusus saat kosong. |
| 7 | `/keranjang` | **Keranjang:** Daftar item pilihan berisi motif, ukuran, estimasi harga satuan, tombol `-` / `+` untuk mengubah jumlah pembelian per model batik, dan tombol *Hapus*. Mengurangi jumlah dari `1` ke `0` akan menghapus baris item. Tombol *Tinjau Pilihan* membuka `/ringkasan` (jika keranjang kosong, mengarah kembali ke `/koleksi/wanita`). |
| 8 | `/ringkasan` | **Ringkasan Pesanan:** Tampilan *read-only* daftar item, ukuran, jumlah, dan estimasi total sementara (dengan catatan konfirmasi toko). CTA *Konsultasikan Pesanan* menuju `/konsultasi`; *Ubah Keranjang* kembali ke `/keranjang`. |
| 9 | `/konsultasi` | **Konsultasi Toko:** Menampilkan alamat **Lantai Dasar Blok H18 No. 3, Thamrin City**, jam buka **07.30 – 17.00 WIB**, daftar informasi yang perlu disiapkan pembeli, serta tombol aktif **Hubungi via WhatsApp (`+62 813-8178-7487`)** yang otomatis menyertakan daftar pesanan dari keranjang. |
| 10 | `/bantuan` | **Bantuan:** Panduan ukuran (`S–XXL`), informasi pengiriman (**JNE & J&T Express**), panduan perawatan kain batik doby/toyobo, serta informasi pembayaran (**QRIS** & transfer via konfirmasi WA). |
| 11 | `/akun` | **Akun Tamu:** Status belanja sebagai tamu (*Guest Mode*) dengan pintasan cepat menuju `/favorit`, `/keranjang`, `/koleksi/wanita`, dan `/`. |
| 12 | `/menu` | **Direktori Menu:** Peta navigasi lengkap seluruh halaman (Beranda, 4 Kategori, Konsultasi, Favorit, Keranjang, Akun, Bantuan). |
| 13 | `/koleksi/pria` | **Inspirasi Batik Pria:** Halaman editorial foto koleksi pria dengan CTA menuju `/konsultasi`, `/koleksi/wanita`, atau `/`. |
| 14 | `/koleksi/setelan` | **Inspirasi Setelan / One-Set:** Halaman editorial koleksi setelan dengan CTA menuju `/konsultasi`, `/koleksi/wanita`, atau `/`. |
| 15 | `/koleksi/sarimbit` | **Inspirasi Sarimbit & Seragam:** Halaman editorial untuk pesanan keluarga/seragam dengan CTA menuju `/konsultasi`. |
| 16 | `/informasi` | **Privasi & Ketentuan:** Informasi penggunaan data pesanan untuk keperluan konsultasi WhatsApp dan ketentuan pemesanan toko. |

---

## 5. Spesifikasi Komponen React (`src/components/`) & State

### 5.1 Struktur Komponen Modular
Seluruh komponen dipisah di dalam direktori `src/components/` dengan pembagian *props* dan tanggung jawab berikut:

1. **`HeaderNavbar.jsx`**: Menampilkan bar pengumuman jam buka/lokasi, logo *Fawwaz Collection*, navigasi utama (*Pria, Wanita, Setelan, Sarimbit, Konsultasi*), serta ikon akses cepat (*Pencarian, Favorit, Keranjang, Akun*). Badge keranjang menampilkan total unit (`cartCount`) dan disembunyikan saat `cartCount === 0`.
2. **`HomeHero.jsx` & `TrustBar.jsx`**: *Hero section* editorial dan tiga pilar kepercayaan (*Gerai Fisik Thamrin City*, *Foto Real Pict*, *Melayani Ecer & Grosir*).
3. **`RecommendationsSection.jsx`**: Menampilkan 5 produk rekomendasi unggulan (mode *carousel* 3 kartu terlihat di Beranda, dan mode grid 5 kartu produk terkait di halaman Detail).
4. **`CategoryTiles.jsx` & `StoreSpotlight.jsx`**: Empat kartu kategori koleksi dan blok sorotan gerai fisik **Fawwaz Collection (Lt. Dasar Blok H18 No. 3, Thamrin City)** dengan tombol CTA ke `/konsultasi`.
5. **`ProductGrid.jsx` & `ProductCard.jsx`**: Merender daftar katalog per kelompok (*Blus → Tunik → Kemeja*) menggunakan `.map()` dengan `key` unik. Setiap kartu menampilkan foto rasio `3:4`, nama lengkap motif & warna, kategori bahan, estimasi harga dalam Rupiah, serta tombol ikon hati untuk menyimpan favorit. Jika daftar produk kosong, merender pesan *"Belum ada data Produk"*.
6. **`ProductGallery.jsx` & `MotifZoom.jsx`**: Galeri foto utama (`600 × 800 px`) beserta strip *thumbnail* pemilihan varian motif dan halaman tampilan penuh untuk melihat detail serat kain.
7. **`ProductPurchaseForm.jsx` (`SizeSelector` + `QuantityStepper`)**: *Controlled component* untuk memilih ukuran (`S–XXL`, default `M`) dan mengatur jumlah pembelian per model batik menggunakan tombol `-` dan `+` (minimal `1`), lalu mengirim data ke state keranjang saat tombol *Tambah ke Keranjang* diklik.
8. **`ProductDetailsAccordion.jsx`**: Panel buka/tutup (*accordion*) untuk detail bahan/deskripsi produk serta tautan menuju panduan ukuran dan pengiriman di `/bantuan`.
9. **`FavoritesList.jsx`**: Menampilkan daftar motif tersimpan dengan tombol *Lihat Detail* dan *Hapus*, serta *empty state* saat favorit kosong.
10. **`CartList.jsx` & `CartSummary.jsx`**:
    * `CartList`: Menampilkan setiap baris item di keranjang dilengkapi kontrol **`-` dan `+`** agar pembeli dapat menambah atau mengurangi kuantitas tiap model batik dengan bebas, tombol *Hapus*, serta tombol cepat menuju konsultasi.
    * `CartSummary`: Menampilkan ringkasan pesanan *read-only* beserta estimasi total harga sementara sebelum dikonfirmasi via WhatsApp.
11. **`ConsultationPanel.jsx` & `InfoPageLayout.jsx`**: *Layout* bersama untuk halaman informasi, panduan bantuan (`/bantuan`), dan panel konsultasi (`/konsultasi`) yang merangkai pesan otomatis ke WhatsApp `+62 813-8178-7487`.
12. **`Footer.jsx`**: Menampilkan tautan navigasi koleksi, bantuan, label metode pembayaran (**QRIS**), label kurir (**JNE, J&T Express**), alamat gerai Thamrin City, dan tautan informasi legal.

### 5.2 Manajemen State di `App.jsx`
* **`catalog`**: Array objek seluruh 19 produk/varian batik (disimpan sebagai sumber data tunggal).
* **`favoriteIds`**: Array berisi ID varian motif yang disimpan ke favorit (tanpa duplikasi).
* **`cartLines`**: Array objek `{ variantId, size, quantity }`. Menggunakan kunci gabungan `variantId + size` sehingga pembeli bisa memesan motif yang sama dalam ukuran berbeda maupun menambah jumlah unit (`quantity`) lewat tombol `+`.
* **Derived State:** `cartCount` (total seluruh `quantity` di `cartLines`), `isCartEmpty`, dan `isFavoritesEmpty` dihitung langsung dari array sumber.

---

## 6. Design Tokens & Standar UI (Tailwind CSS)

### 6.1 Palet Warna Semantik
Konfigurasi pada `tailwind.config.js`:
* `brand-primary`: `#9E472A` (Terakota — tombol CTA utama, tautan aktif, aksen editorial)
* `brand-primary-hover`: `#7E361E` (Terakota gelap untuk status *hover*)
* `brand-secondary`: `#5C6B4D` (Olive — tombol aksi Konsultasi / WhatsApp)
* `bg-primary`: `#FAF8F5` (Alabaster — latar belakang utama halaman)
* `bg-surface`: `#EFECE8` (Permukaan sekunder, kartu netral, latar ukuran habis)
* `border-subtle`: `#E2DDD7` (Garis pemisah / *divider* dan *border* kartu)
* `text-primary`: `#1C1C1C` (Teks utama, latar footer gelap, tombol ukuran terpilih)
* `text-secondary`: `#5E5A56` (Teks deskripsi dan metadata)
* `accent-gold`: `#D99B26` (Aksen emas & *badge* pilihan toko `#EBD7AF` / teks `#5A3B10`)

### 6.2 Tipografi
* **`font-display` (`Playfair Display`):** Hero H1 (`60px`), Judul Halaman (`44–48px`), Judul Section (`30–40px`), Judul Kategori (`24px`), Caption Editorial Italic (`15–16px`).
* **`font-sans` (`Inter`):** Navigasi & Tombol (`13–14px`), Body Text (`14–16px`), Harga Detail (`28px Semi Bold`), Harga Kartu (`14px Semi Bold`).

### 6.3 Geometri & Responsivitas
* **Kontainer Utama:** Lebar maksimal `1296px` (pada acuan kanvas *desktop* `1440px` dengan margin `72px`).
* **Grid Katalog:** 4 kolom (`306px` per kartu, `gap-6` / `24px`) pada layar *desktop*, beradaptasi ke 2–3 kolom pada layar tablet, dan 1–2 kolom pada layar *mobile*.
* **Rasio & Sudut Gambar:** Foto kartu katalog rasio `3:4` (`rounded-3xl` / `24px`), foto utama detail produk rasio `3:4` (`rounded-[32px]`), tombol ukuran `60 × 48 px` (`rounded-xl`), dan tombol CTA utama berbentuk pil (`rounded-full`, tinggi `52–56px`).

---

## 7. Kriteria Penerimaan (Acceptance Criteria) MVP
1. Pengunjung dapat menelusuri seluruh 19 motif batik pada `/koleksi/wanita`, membuka halaman detail dan `/zoom`, lalu kembali tanpa kehilangan pilihan ukuran dan jumlah.
2. Pembeli dapat menambah atau mengurangi kuantitas pembelian per model batik menggunakan tombol **`+` dan `-`** baik di halaman Detail Produk maupun langsung di dalam halaman Keranjang (`/keranjang`), dengan *badge* jumlah unit pada header yang otomatis terbarui.
3. Mengurangi jumlah dari `1` ke `0` di keranjang akan menghapus item tersebut dan menampilkan tampilan kosong jika seluruh item dihapus.
4. Menyimpan dan menghapus produk di `/favorit` berjalan tanpa duplikasi dan menampilkan pesan khusus saat kosong.
5. Halaman `/ringkasan` menampilkan daftar motif, ukuran, jumlah, dan estimasi harga dengan akurat, lalu tombol konsultasi pada `/konsultasi` mengarahkan pembeli ke WhatsApp resmi **Fawwaz Collection (`+62 813-8178-7487`)** beserta rincian pesanan.