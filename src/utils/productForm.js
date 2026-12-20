// Fungsi murni untuk form produk admin (mudah diuji di Tugas 12).

import { CATALOG_GROUP_ORDER } from '../data/StoreContent';

export const PRODUCT_STATUS_OPTIONS = [
  { value: 'PUBLISHED', label: 'Terbit (tampil di toko)' },
  { value: 'DRAFT', label: 'Draf' },
  { value: 'HIDDEN', label: 'Disembunyikan' },
  { value: 'ARCHIVED', label: 'Arsip' },
];

export const EMPTY_FORM = {
  name: '',
  group: CATALOG_GROUP_ORDER[0],
  motifSubtitle: '',
  price: '',
  costPrice: '',
  stock: '10',
  status: 'PUBLISHED',
  isRecommended: false,
  image: '',
  modelImage: '',
  shortTitle: '',
  groupSubtitle: '',
  materialMeta: '',
  description: '',
};

/** Isi form dari data produk (mode ubah) atau kosong (mode tambah). */
export function toFormValues(product) {
  if (!product) return EMPTY_FORM;
  return {
    name: product.name,
    group: product.group,
    motifSubtitle: product.motifSubtitle,
    price: String(product.price),
    costPrice: product.costPrice == null ? '' : String(product.costPrice),
    stock: String(product.stock),
    status: product.status,
    isRecommended: product.isRecommended,
    image: product.image,
    modelImage: product.modelImage,
    shortTitle: product.shortTitle,
    groupSubtitle: product.groupSubtitle,
    materialMeta: product.materialMeta,
    description: product.description,
  };
}

/** Mengubah isi form menjadi body request sesuai DTO backend. */
export function toProductPayload(values, { includeCostPrice = true } = {}) {
  const payload = {
    name: values.name.trim(),
    group: values.group,
    motifSubtitle: values.motifSubtitle.trim(),
    price: Number(values.price),
    stock: Number(values.stock),
    status: values.status,
    isRecommended: values.isRecommended,
    image: values.image.trim(),
  };
  // Harga modal hanya dikirim oleh Owner (backend menolak bila Admin mengirimnya)
  if (includeCostPrice) {
    payload.costPrice = values.costPrice === '' ? null : Number(values.costPrice);
  }
  for (const key of ['modelImage', 'shortTitle', 'groupSubtitle', 'materialMeta', 'description']) {
    if (values[key].trim()) payload[key] = values[key].trim();
  }
  return payload;
}

/** Hanya field yang berubah yang dikirim saat mengubah produk. */
export function diffPayload(original, next) {
  return Object.fromEntries(
    Object.entries(next).filter(([key, value]) => original[key] !== value)
  );
}

