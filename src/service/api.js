// Semua komunikasi frontend ke backend NestJS ada di file ini.
// Alamat backend diatur lewat VITE_API_URL (lihat .env.example).

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(
  /\/+$/,
  ''
);

/** Error dari backend, membawa status HTTP dan pesan yang bisa ditampilkan ke pengguna. */
export class ApiError extends Error {
  constructor(message, status, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

/** Mengubah body error NestJS ({ message: string | string[] }) menjadi satu kalimat. */
export function extractErrorMessage(body, status) {
  const message = body?.message;
  if (Array.isArray(message) && message.length > 0) return message.join(' ');
  if (typeof message === 'string' && message.trim()) return message;
  return `Permintaan gagal (status ${status}).`;
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (networkError) {
    if (networkError?.name === 'AbortError') throw networkError;
    throw new ApiError(
      `Tidak dapat terhubung ke server toko (${API_URL}). Pastikan backend sudah berjalan.`,
      0
    );
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(extractErrorMessage(data, response.status), response.status, data);
  }
  return data;
}

const encode = (value) => encodeURIComponent(value);

// ---------------------------------------------------------------------------
// Produk (etalase pelanggan)
// ---------------------------------------------------------------------------

/** Katalog untuk pelanggan: hanya produk yang berstatus PUBLISHED. */
export function fetchProducts(signal) {
  return request('/products?status=PUBLISHED', { signal });
}

/** Detail produk + produk terkait. Produk yang tidak dijual dianggap tidak ditemukan. */
export async function fetchProductDetail(variantId, signal) {
  let product;
  try {
    product = await request(`/products/${encode(variantId)}`, { signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return { product: null, related: [] };
    }
    throw error;
  }

  if (product.status !== 'PUBLISHED') {
    return { product: null, related: [] };
  }

  // Produk terkait tidak wajib: bila gagal, halaman detail tetap tampil
  const related = await request(`/products/${encode(variantId)}/related?limit=4`, {
    signal,
  }).catch(() => []);

  return { product, related };
}

// ---------------------------------------------------------------------------
// Produk (panel admin)
// ---------------------------------------------------------------------------

/** Semua produk termasuk DRAFT/HIDDEN/ARCHIVED. */
export function fetchAllProducts(status) {
  const query = status ? `?status=${encode(status)}` : '';
  return request(`/products${query}`);
}

export function fetchProductStats() {
  return request('/products/stats');
}

export function createProduct(payload) {
  return request('/products', { method: 'POST', body: payload });
}

export function updateProduct(id, payload) {
  return request(`/products/${encode(id)}`, { method: 'PATCH', body: payload });
}

export function deleteProduct(id) {
  return request(`/products/${encode(id)}`, { method: 'DELETE' });
}

/** allocations: { S?: number, M?: number, L?: number, XL?: number, XXL?: number } */
export function allocateStock(id, allocations) {
  return request(`/products/${encode(id)}/allocate`, {
    method: 'PATCH',
    body: { allocations },
  });
}

export function fetchStockMovements(variantId) {
  const query = variantId ? `?variantId=${encode(variantId)}` : '';
  return request(`/stock-movements${query}`);
}

// ---------------------------------------------------------------------------
// Pesanan
// ---------------------------------------------------------------------------

/** payload: { recipientName, phone?, address, shippingServiceId, note?, items: [{ variantId, size, quantity }] } */
export function createOrder(payload) {
  return request('/orders', { method: 'POST', body: payload });
}

export function fetchOrders(status) {
  const query = status ? `?status=${encode(status)}` : '';
  return request(`/orders${query}`);
}

export function fetchOrderStats() {
  return request('/orders/stats');
}

export function updateOrderStatus(id, status, reason) {
  return request(`/orders/${encode(id)}/status`, {
    method: 'PATCH',
    body: reason ? { status, reason } : { status },
  });
}

// ---------------------------------------------------------------------------
// Referensi batik dari Wikipedia (API publik pihak ketiga)
// ---------------------------------------------------------------------------

const BATIK_REFERENCE_API =
  'https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=motif%20batik&format=json&origin=*&srlimit=5';

export async function fetchBatikReferences(signal) {
  const response = await fetch(BATIK_REFERENCE_API, {
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Layanan referensi membalas dengan status ${response.status}.`);
  }

  const payload = await response.json();
  const articles = payload?.query?.search;

  if (!Array.isArray(articles)) {
    throw new Error('Format data referensi batik tidak sesuai.');
  }

  if (
    articles.some(
      (article) =>
        !article ||
        !Number.isInteger(article.pageid) ||
        typeof article.title !== 'string' ||
        !article.title.trim()
    )
  ) {
    throw new Error('Data artikel referensi batik tidak lengkap.');
  }

  return articles.map((article) => ({
    id: article.pageid,
    title: article.title,
    excerpt:
      new DOMParser()
        .parseFromString(article.snippet || '', 'text/html')
        .body.textContent?.trim() || '',
    wordCount: Number.isFinite(article.wordcount) ? article.wordcount : null,
    url: `https://id.wikipedia.org/?curid=${article.pageid}`,
  }));
}
