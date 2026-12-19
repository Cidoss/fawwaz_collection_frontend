import { INITIAL_CATALOG } from '../data/Catalog';
import { PRODUCT_SIZES } from '../data/StoreContent';

const STORAGE_KEY = 'fawwaz_admin_demo_v1';

export const ADMIN_DEMO_ACCOUNTS = [
  {
    id: 'owner-01',
    username: 'owner',
    name: 'Pemilik Fawwaz Collection',
    role: 'OWNER',
    password: 'owner123',
  },
  {
    id: 'admin-01',
    username: 'admin',
    name: 'Staf Operasional',
    role: 'ADMIN',
    password: 'admin123',
  },
];

const DEFAULT_THRESHOLD = 3;

function buildInitialCatalogAndStock() {
  const products = INITIAL_CATALOG.map((item) => ({
    ...item,
    status: 'PUBLISHED', // 'PUBLISHED' | 'DRAFT' | 'HIDDEN' | 'ARCHIVED'
    unallocated: item.stock ?? 10,
    skuStock: PRODUCT_SIZES.reduce((acc, size) => {
      acc[size] = 0; // Wajib dialokasikan manual sesuai aturan bagian 2.1
      return acc;
    }, {}),
    lowStockThreshold: DEFAULT_THRESHOLD,
    costPrice: null, // Khusus Owner
  }));
  return products;
}

function buildInitialState() {
  return {
    isDemoMode: true,
    sessionUser: null,
    products: buildInitialCatalogAndStock(),
    stockMovements: [],
    orders: [],
    customers: [],
    auditLogs: [],
  };
}

export function loadAdminState() {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      ...buildInitialState(),
      dataError: 'Data pengelola tidak dapat dibaca. Pulihkan data untuk melanjutkan.',
    };
  }

  if (raw) {
    try {
      const state = JSON.parse(raw);
      if (!state || !Array.isArray(state.products)) {
        throw new TypeError('Struktur data admin tidak valid.');
      }
      return state;
    } catch {
      return {
        ...buildInitialState(),
        dataError: 'Data pengelola tidak dapat dibaca. Pulihkan data untuk melanjutkan.',
      };
    }
  }

  const initial = buildInitialState();
  try {
    saveAdminState(initial);
    return initial;
  } catch {
    return {
      ...initial,
      dataError: 'Data pengelola tidak dapat disimpan. Periksa penyimpanan browser lalu coba lagi.',
    };
  }
}

export function resetAdminState() {
  const initial = buildInitialState();
  saveAdminState(initial);
  return initial;
}

export function saveAdminState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function recordAudit(state, { actor, action, entityId, before, after, reason = '' }) {
  return {
    id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    actorId: actor?.id || 'system',
    actorName: actor?.name || 'Sistem',
    actorRole: actor?.role || 'SYSTEM',
    action,
    entityId,
    before,
    after,
    reason,
  };
}

export function allocateSkuStock(state, { variantId, allocations, actor }) {
  const target = state.products.find((p) => p.id === variantId);
  if (!target) throw new Error('Produk tidak ditemukan.');

  const totalRequested = PRODUCT_SIZES.reduce((sum, size) => {
    const qty = Number(allocations[size] ?? 0);
    if (!Number.isInteger(qty) || qty < 0) {
      throw new Error(`Jumlah ukuran ${size} harus bilangan bulat non-negatif.`);
    }
    return sum + qty;
  }, 0);

  if (totalRequested > target.unallocated) {
    throw new Error(
      `Total alokasi (${totalRequested}) melebihi sisa belum dialokasikan (${target.unallocated}).`
    );
  }

  const nextSkuStock = { ...target.skuStock };
  const newMovements = [];
  const now = new Date().toISOString();

  for (const size of PRODUCT_SIZES) {
    const delta = Number(allocations[size] ?? 0);
    if (delta > 0) {
      const beforeQty = nextSkuStock[size] || 0;
      const afterQty = beforeQty + delta;
      nextSkuStock[size] = afterQty;
      newMovements.push({
        id: `MOV-${Date.now()}-${size}-${Math.floor(Math.random() * 1000)}`,
        timestamp: now,
        variantId,
        size,
        delta,
        beforeQty,
        afterQty,
        reason: 'ALOKASI_AWAL',
        actorName: actor?.name || 'Admin',
      });
    }
  }

  const updatedProduct = {
    ...target,
    skuStock: nextSkuStock,
    unallocated: target.unallocated - totalRequested,
  };

  return {
    ...state,
    products: state.products.map((p) => (p.id === variantId ? updatedProduct : p)),
    stockMovements: [...newMovements, ...state.stockMovements],
    auditLogs: [
      recordAudit(state, {
        actor,
        action: 'ALLOCATE_STOCK',
        entityId: variantId,
        before: { unallocated: target.unallocated, skuStock: target.skuStock },
        after: { unallocated: updatedProduct.unallocated, skuStock: updatedProduct.skuStock },
        reason: 'Alokasi awal stok fisik per ukuran',
      }),
      ...state.auditLogs,
    ],
  };
}