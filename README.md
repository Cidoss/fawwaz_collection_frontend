# Fawwaz Collection — Frontend

Fawwaz Collection adalah toko batik fisik di Lantai Dasar Blok H18 No. 3, Thamrin City, yang selama ini hanya berjualan langsung di gerai. Aplikasi web ini menjadi etalase digital resmi toko: pelanggan dari luar Thamrin City dapat menjelajahi 19 motif batik koleksi wanita, memilih ukuran, lalu memesan dan mengonfirmasi lewat WhatsApp. Pengelola toko dapat mengatur produk, stok, dan pesanan melalui panel admin.

Data produk, stok, dan pesanan diambil dari backend NestJS + PostgreSQL (`fawwaz_collection_Backend`).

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

**Tata letak dan responsif.** Lebar konten maksimal 1296px. Grid katalog 4 kolom di desktop, 2–3 kolom di tablet, dan 1–2 kolom di HP. Foto produk berasio 3:4 dengan sudut membulat. Di HP, navigasi dipindah ke menu hamburger, dan tabel admin berubah menjadi daftar ringkas agar tidak perlu digeser ke samping.

**Status tampilan.** Setiap halaman yang memuat data punya tampilan *loading*, pesan *error* dengan tombol **Coba Lagi**, dan pesan khusus saat data kosong.

---

## Fitur Pelanggan

**Beranda (`/`)**
Hero editorial, tiga pilar kepercayaan toko (gerai fisik Thamrin City, foto asli, melayani ecer dan grosir), carousel 5 produk **Pilihan Toko**, kartu kategori, sorotan gerai, dan referensi artikel motif batik dari Wikipedia Indonesia.

**Koleksi Wanita (`/koleksi/wanita`)**
Menampilkan seluruh motif dalam tiga kelompok berurutan: Blus Batik Doby, Tunik Kombinasi Doby dan Toyobo, serta Kemeja Kerah Rempel. Hanya produk berstatus *terbit* yang tampil.

**Pencarian (`/pencarian`)**
Pintasan ke tiap kelompok koleksi dan produk unggulan.

**Detail Produk (`/produk/:id`)**
Galeri foto dengan thumbnail varian warna, halaman zoom untuk melihat detail motif, dan pemilih ukuran S–XXL yang menampilkan **stok tiap ukuran**. Ukuran yang habis ditandai coret dan tidak bisa dibeli. Jumlah pembelian diatur dengan tombol `−` dan `+`, dibatasi sesuai stok ukuran yang dipilih. Di bagian bawah ada informasi bahan dan produk terkait dari kelompok yang sama.

**Akun (`/akun`)**
Satu form untuk login dan registrasi. Tamu bebas melihat katalog, tetapi perlu login untuk menyimpan favorit atau membeli. Setelah login, aksi yang tertunda (misalnya menambah ke keranjang) otomatis dilanjutkan, dan header menampilkan sapaan *"Halo, nama pengguna"*.

**Favorit (`/favorit`)**
Menyimpan motif yang disukai tanpa duplikasi, dengan tombol lihat detail dan hapus.

**Keranjang (`/keranjang`)**
Daftar item per motif dan ukuran. Jumlah bisa diubah dengan `−` dan `+` tanpa melebihi stok ukuran; mengurangi dari 1 ke 0 menghapus item. Lencana di ikon keranjang menampilkan total unit.

**Ringkasan dan Checkout (`/ringkasan`, `/checkout`)**
Pelanggan mengisi nama penerima, nomor WhatsApp, alamat, dan catatan, lalu memilih JNE REG atau JNE YES. Pembayaran memakai QRIS. Saat **Buat Pesanan** ditekan, pesanan disimpan ke database dan mendapat nomor (contoh `ORD-20261220-0001`), lalu pelanggan diarahkan ke WhatsApp toko dengan rincian pesanan dan total yang sudah terisi otomatis.

**Konsultasi (`/cs`)**
Informasi alamat gerai, jam buka 07.30–17.00 WIB, dan tombol WhatsApp yang otomatis menyertakan isi keranjang.

**Halaman informasi**
Inspirasi koleksi Pria, Setelan, dan Sarimbit; Bantuan (panduan ukuran, pengiriman, perawatan kain, pembayaran); Privasi dan Ketentuan; serta Menu yang berisi peta seluruh halaman.

---

## Fitur Admin

Login memakai akun pengelola (`owner` atau `admin`) melalui form akun yang sama, lalu otomatis masuk ke `/admin`. Halaman admin tidak bisa dibuka tanpa sesi pengelola.

**Ringkasan (`/admin`)**
Kartu omzet dari pesanan selesai, jumlah pesanan baru, unit terjual, dan jumlah pelanggan. Juga menampilkan total stok, stok yang belum dialokasikan, daftar ukuran yang stoknya menipis, dan produk Pilihan Toko yang sedang terbit.

**Produk (`/admin/produk`)**
Daftar semua produk dengan pencarian dan filter status.
- **Tambah:** form berisi nama, kelompok koleksi, motif, harga jual, harga modal, stok, status, foto, dan deskripsi.
- **Ubah:** membuka form yang sama dengan data terisi; hanya bagian yang diubah yang dikirim.
- **Hapus:** meminta konfirmasi terlebih dahulu; riwayat pesanan lama tetap tersimpan.
- Kesalahan dari server, seperti nama kembar atau harga di bawah Rp50.000, ditampilkan langsung di form.

**Matriks Stok (`/admin/stok`)**
Tabel stok setiap produk per ukuran S–XXL. Stok baru dibagikan (dialokasikan) ke tiap ukuran sebelum bisa dibeli pelanggan, dan alokasi tidak bisa melebihi sisa stok.

**Pesanan (`/admin/pesanan`)**
Daftar pesanan dengan filter status. Setiap pesanan bisa dibuka untuk melihat penerima, alamat, item, ongkir, dan riwayat status. Admin memindahkan status sesuai alur **Baru → Diproses → Dikirim → Selesai**, bisa mencatat nomor resi saat dikirim, atau **membatalkan** pesanan dengan alasan; stok otomatis dikembalikan.

---

## Catatan

- Login dan registrasi saat ini masih simulasi di browser. Autentikasi sungguhan dengan JWT dikerjakan pada Tugas 11.
- Favorit dan keranjang pelanggan masih tersimpan sementara selama halaman terbuka.