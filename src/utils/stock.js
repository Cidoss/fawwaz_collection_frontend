// Fungsi murni untuk menghitung stok per ukuran (mudah diuji di Tugas 12).

import { PRODUCT_SIZES } from '../data/StoreContent';

/** Stok satu ukuran dari data produk backend (skuStock). */
export function getSizeStock(product, size) {
  const qty = Number(product?.skuStock?.[size] ?? 0);
  return Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 0;
}

/** Total stok yang siap dijual (sudah dialokasikan ke ukuran). */
export function getSellableStock(product) {
  return PRODUCT_SIZES.reduce((sum, size) => sum + getSizeStock(product, size), 0);
}

/** Jumlah unit varian + ukuran tertentu yang sudah ada di keranjang. */
export function getQuantityInCart(cartLines, variantId, size) {
  return cartLines
    .filter((line) => line.variantId === variantId && line.size === size)
    .reduce((sum, line) => sum + line.quantity, 0);
}

/** Sisa unit yang masih boleh ditambahkan ke keranjang untuk varian + ukuran ini. */
export function getAddableQuantity(product, size, cartLines = []) {
  return Math.max(0, getSizeStock(product, size) - getQuantityInCart(cartLines, product?.id, size));
}

/** Ukuran pertama yang masih ada stoknya, atau null bila semua habis. */
export function getFirstAvailableSize(product) {
  return PRODUCT_SIZES.find((size) => getSizeStock(product, size) > 0) ?? null;
}
