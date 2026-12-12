import { INITIAL_CATALOG } from '../data/Catalog';

const REVIEWS_API_URL = 'https://dummyjson.com/comments?limit=4';

const simulateNetwork = (ms = 250) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// 1. Ambil Ulasan Pelanggan (External REST API via fetch)
export async function fetchCustomerReviews() {
  const response = await fetch(REVIEWS_API_URL);

  if (!response.ok) {
    throw new Error(`Gagal memuat ulasan pelanggan (HTTP ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data?.comments)) {
    throw new Error('Format data ulasan dari server tidak sesuai.');
  }

  return data.comments.map((item) => ({
    id: item.id,
    reviewerName: item.user?.fullName || item.user?.username || 'Pelanggan Fawwaz Collection',
    username: item.user?.username ? `@${item.user.username}` : 'Pembeli Terverifikasi',
    comment: item.body,
  }));
}

// 2. Ambil Semua Produk Katalog (Untuk Beranda Rekomendasi & Halaman Koleksi)
export async function fetchProducts(catalogSource = INITIAL_CATALOG) {
  await simulateNetwork(250);
  return catalogSource;
}

// 3. Ambil Detail 1 Produk + Motif Terkait (Untuk Halaman Detail Produk)
export async function fetchProductDetail(variantId, catalogSource = INITIAL_CATALOG) {
  await simulateNetwork(200);
  const product = catalogSource.find((item) => item.id === variantId) || null;

  if (!product) {
    return { product: null, related: [] };
  }

  const related = catalogSource
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return { product, related };
}