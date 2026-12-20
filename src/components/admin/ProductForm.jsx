import { useMemo, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { CATALOG_GROUP_ORDER } from '../../data/StoreContent';
import {
  PRODUCT_STATUS_OPTIONS,
  diffPayload,
  toFormValues,
  toProductPayload,
} from '../../utils/productForm';

const inputClass =
  'w-full h-11 px-3.5 rounded-xl bg-white border border-border-subtle text-sm text-text-primary focus:border-brand-primary';

function Field({ id, label, hint, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-text-primary">
        {label}
      </label>
      {children}
      {hint && <p className="text-[11px] text-text-secondary">{hint}</p>}
    </div>
  );
}

export default function ProductForm({
  product = null,
  imageOptions = [],
  isSaving = false,
  canEditCostPrice = true,
  error = '',
  onSubmit,
  onCancel,
}) {
  const isEdit = Boolean(product);
  const [values, setValues] = useState(() => toFormValues(product));
  const payloadOptions = { includeCostPrice: canEditCostPrice };
  const original = useMemo(
    () => toProductPayload(toFormValues(product), { includeCostPrice: canEditCostPrice }),
    [product, canEditCostPrice]
  );

  const set = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = toProductPayload(values, payloadOptions);
    onSubmit(isEdit ? diffPayload(original, payload) : payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-bg-surface border border-brand-primary/40 p-5 sm:p-6 space-y-5"
      aria-label={isEdit ? 'Form ubah produk' : 'Form tambah produk'}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-text-primary">
            {isEdit ? 'Ubah Produk' : 'Tambah Produk Baru'}
          </h2>
          {isEdit && <p className="text-xs text-text-secondary mt-0.5">{product.name}</p>}
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Tutup form"
          className="w-10 h-10 rounded-full hover:bg-bg-primary inline-flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field id="pf-name" label="Nama produk" hint="Contoh: Blus Batik Doby Parang: Sogan">
          <input id="pf-name" required minLength={3} value={values.name} onChange={set('name')} className={inputClass} />
        </Field>
        <Field id="pf-group" label="Kelompok koleksi">
          <select id="pf-group" value={values.group} onChange={set('group')} className={inputClass}>
            {CATALOG_GROUP_ORDER.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </Field>
        <Field id="pf-motif" label="Warna & motif" hint="Contoh: Cokelat Klasik · Parang Sogan">
          <input id="pf-motif" required minLength={2} value={values.motifSubtitle} onChange={set('motifSubtitle')} className={inputClass} />
        </Field>
        <Field id="pf-status" label="Status">
          <select id="pf-status" value={values.status} onChange={set('status')} className={inputClass}>
            {PRODUCT_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="pf-price" label="Harga jual (Rp)" hint="Minimal Rp50.000">
          <input id="pf-price" type="number" required min={50000} step={1000} value={values.price} onChange={set('price')} className={inputClass} />
        </Field>
        {canEditCostPrice && (
          <Field id="pf-cost" label="Harga modal (Rp, opsional)" hint="Hanya terlihat oleh Owner">
            <input id="pf-cost" type="number" min={0} step={1000} value={values.costPrice} onChange={set('costPrice')} className={inputClass} />
          </Field>
        )}
        <Field
          id="pf-stock"
          label="Stok total (pcs)"
          hint={isEdit ? 'Tidak boleh di bawah stok yang sudah dialokasikan ke ukuran.' : 'Dialokasikan ke ukuran lewat menu Matriks Stok.'}
        >
          <input id="pf-stock" type="number" required min={0} step={1} value={values.stock} onChange={set('stock')} className={inputClass} />
        </Field>
        <div className="flex items-center gap-2.5 sm:pt-6">
          <input id="pf-recommended" type="checkbox" checked={values.isRecommended} onChange={set('isRecommended')} className="w-4 h-4 accent-brand-primary" />
          <label htmlFor="pf-recommended" className="text-sm text-text-primary">
            Tampilkan sebagai <strong>Pilihan Toko</strong> (maks. 5)
          </label>
        </div>
        <Field id="pf-image" label="Foto produk" hint="Path di folder public, diawali /images/">
          <input id="pf-image" required list="pf-image-options" pattern="/images/.+" value={values.image} onChange={set('image')} placeholder="/images/blus/nama-foto.webp" className={inputClass} />
        </Field>
        <Field id="pf-model-image" label="Foto model (opsional)">
          <input id="pf-model-image" list="pf-image-options" pattern="/images/.+" value={values.modelImage} onChange={set('modelImage')} placeholder="Sama dengan foto produk bila kosong" className={inputClass} />
        </Field>
        <datalist id="pf-image-options">
          {imageOptions.map((path) => (
            <option key={path} value={path} />
          ))}
        </datalist>
        <Field id="pf-material" label="Bahan (opsional)" hint="Contoh: Batik doby · Wanita">
          <input id="pf-material" value={values.materialMeta} onChange={set('materialMeta')} className={inputClass} />
        </Field>
        <Field id="pf-group-subtitle" label="Keterangan kelompok (opsional)" hint="Contoh: 7 pilihan warna dan motif">
          <input id="pf-group-subtitle" value={values.groupSubtitle} onChange={set('groupSubtitle')} className={inputClass} />
        </Field>
      </div>

      <Field id="pf-description" label="Deskripsi (opsional)">
        <textarea id="pf-description" rows={3} value={values.description} onChange={set('description')} className="w-full p-3.5 rounded-xl bg-white border border-border-subtle text-sm" />
      </Field>

      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center gap-2 disabled:opacity-60"
        >
          {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
          {isEdit ? 'Simpan Perubahan' : 'Tambah Produk'}
        </button>
        <button type="button" onClick={onCancel} className="h-12 px-6 rounded-full border border-border-subtle text-xs font-medium">
          Batal
        </button>
      </div>
    </form>
  );
}
