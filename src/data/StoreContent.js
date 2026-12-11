export const PRODUCT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export const CATALOG_GROUP_ORDER = [
  'Blus Batik Doby Ritsleting Belakang',
  'Tunik Kombinasi Batik Doby dan Toyobo',
  'Kemeja Batik Kombinasi Kerah Rempel',
];

export const CS_TOPIC_OPTIONS = [
  'Tanya ketersediaan stok & ukuran (S–XXL)',
  'Pemesanan grosir / kodian / seragam',
  'Konfirmasi pesanan & pengiriman JNE',
  'Tanya detail bahan & motif batik',
];

export const JNE_SERVICES = [
  { id: 'jne-reg', label: 'JNE REG (Reguler)', fee: 18000 },
  { id: 'jne-yes', label: 'JNE YES (Yakin Esok Sampai)', fee: 32000 },
];

export const EXPLORE_MENU_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Batik wanita', to: '/koleksi/wanita' },
  { label: 'Batik pria', to: '/koleksi/pria' },
  { label: 'Setelan / One-Set', to: '/koleksi/setelan' },
  { label: 'Sarimbit & seragam', to: '/koleksi/sarimbit' },
  { label: 'CS / konsultasi', to: '/cs' },
  { label: 'Favorit', to: '/favorit' },
  { label: 'Keranjang', to: '/keranjang' },
  { label: 'Akun / belanja sebagai tamu', to: '/akun' },
  { label: 'Bantuan', to: '/bantuan' },
];

export const HELP_CARDS = [
  {
    heading: 'Ukuran & Stok',
    body: 'Tersedia pilihan ukuran S hingga XXL pada koleksi busana. Untuk kebutuhan seragam atau jumlah banyak, Anda dapat menanyakan ketersediaan stok langsung ke CS.',
  },
  {
    heading: 'Pengiriman & Pembayaran',
    body: 'Pengiriman didukung melalui JNE dan pembayaran menggunakan QRIS. Anda juga dapat mengirim rincian pesanan ke WhatsApp resmi toko.',
  },
];

export const DEFAULT_PRODUCT_STOCK = 10;