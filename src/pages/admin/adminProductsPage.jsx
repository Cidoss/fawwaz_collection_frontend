import { useCallback, useEffect, useMemo, useState } from 'react';
import { Loader2, Pencil, Plus, Search, Star, Trash2 } from 'lucide-react';
import { formatRupiah } from '../../data/Catalog';
import { createProduct, deleteProduct, fetchAllProducts, updateProduct } from '../../service/api';
import ProductForm from '../../components/admin/ProductForm';
import { PRODUCT_STATUS_OPTIONS } from '../../utils/productForm';
import { PageError, PageLoading } from '../../components/PageAsyncState';

const STATUS_BADGE = {
  PUBLISHED: 'bg-green-50 text-green-800 border-green-200',
  DRAFT: 'bg-amber-50 text-amber-800 border-amber-200',
  HIDDEN: 'bg-gray-100 text-gray-700 border-gray-200',
  ARCHIVED: 'bg-red-50 text-red-800 border-red-200',
};
const STATUS_LABEL = Object.fromEntries(
  PRODUCT_STATUS_OPTIONS.map((o) => [o.value, o.label.split(' (')[0]])
);

export default function AdminProductsPage({ currentUser = null, onCatalogChanged = () => {} }) {
  // Hapus produk & harga modal khusus Owner (sama dengan aturan di backend)
  const isOwner = currentUser?.role === 'OWNER';
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // null = form tertutup, 'new' = tambah, objek produk = ubah
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const loadProducts = useCallback(async () => {
    setLoadError('');
    try {
      setProducts(await fetchAllProducts());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const imageOptions = useMemo(
    () => [...new Set(products.flatMap((p) => [p.image, p.modelImage]).filter(Boolean))].sort(),
    [products]
  );

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!statusFilter || p.status === statusFilter) &&
        (!q || p.name.toLowerCase().includes(q) || p.motifSubtitle.toLowerCase().includes(q))
    );
  }, [products, query, statusFilter]);

  const openForm = (target) => {
    setEditing(target);
    setFormError('');
    setFeedback({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (payload) => {
    const isEdit = editing !== 'new';
    if (isEdit && Object.keys(payload).length === 0) {
      setEditing(null);
      setFeedback({ type: 'success', text: 'Tidak ada perubahan yang disimpan.' });
      return;
    }

    setIsSaving(true);
    setFormError('');
    try {
      const saved = isEdit
        ? await updateProduct(editing.id, payload)
        : await createProduct(payload);
      setEditing(null);
      setFeedback({
        type: 'success',
        text: isEdit ? `Perubahan "${saved.name}" tersimpan.` : `Produk "${saved.name}" ditambahkan.`,
      });
      await loadProducts();
      onCatalogChanged();
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Hapus produk "${product.name}"?\n\nStok per ukurannya ikut terhapus. Pesanan lama tetap tersimpan.`
    );
    if (!confirmed) return;

    setDeletingId(product.id);
    setFeedback({ type: '', text: '' });
    try {
      await deleteProduct(product.id);
      setFeedback({ type: 'success', text: `Produk "${product.name}" dihapus.` });
      if (editing?.id === product.id) setEditing(null);
      await loadProducts();
      onCatalogChanged();
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) return <PageLoading message="Memuat daftar produk..." />;
  if (loadError) {
    return <PageError title="Gagal Memuat Produk" error={loadError} onRetry={loadProducts} />;
  }

  return (
    <div className="space-y-6">
      {feedback.text && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`rounded-2xl px-4 py-3 text-xs border ${
            feedback.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-green-50 border-green-200 text-green-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {editing && (
        <ProductForm
          key={editing === 'new' ? 'new' : editing.id}
          product={editing === 'new' ? null : editing}
          imageOptions={imageOptions}
          isSaving={isSaving}
          canEditCostPrice={isOwner}
          error={formError}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <label className="relative flex-1 max-w-sm">
            <span className="sr-only">Cari produk</span>
            <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau motif"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-border-subtle text-sm"
            />
          </label>
          <label>
            <span className="sr-only">Filter status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 px-4 rounded-full bg-white border border-border-subtle text-sm"
            >
              <option value="">Semua status</option>
              {PRODUCT_STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {STATUS_LABEL[o.value]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          onClick={() => openForm('new')}
          className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Produk
        </button>
      </div>

      <p className="text-xs text-text-secondary">
        Menampilkan {visibleProducts.length} dari {products.length} produk.
      </p>

      <div className="rounded-3xl bg-bg-surface border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed md:table-auto text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-text-secondary">
                <th className="py-3.5 px-4 font-medium md:min-w-[240px]">Produk</th>
                <th className="hidden md:table-cell py-3.5 px-3 font-medium text-right">Harga</th>
                <th className="hidden md:table-cell py-3.5 px-3 font-medium">Status</th>
                <th className="hidden md:table-cell py-3.5 px-3 font-medium text-right">Stok</th>
                <th className="w-[60px] sm:w-[110px] md:w-auto py-3.5 px-3 md:px-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {visibleProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-text-secondary">
                    Tidak ada produk yang cocok.
                  </td>
                </tr>
              ) : (
                visibleProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border-subtle last:border-b-0">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt=""
                          loading="lazy"
                          className="w-11 h-14 rounded-lg object-cover bg-white shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-text-primary md:truncate flex items-start md:items-center gap-1.5">
                            {product.isRecommended && (
                              <Star
                                className="w-3.5 h-3.5 shrink-0 fill-brand-primary text-brand-primary"
                                aria-label="Pilihan Toko"
                              />
                            )}
                            {product.name}
                          </p>
                          <p className="text-text-secondary truncate">{product.group}</p>
                          {/* Ringkasan untuk layar kecil (kolom lain disembunyikan) */}
                          <p className="md:hidden mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-semibold text-text-primary">{formatRupiah(product.price)}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full border text-[10px] font-medium ${STATUS_BADGE[product.status]}`}
                            >
                              {STATUS_LABEL[product.status]}
                            </span>
                            <span className="text-text-secondary">stok {product.stock}</span>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden md:table-cell py-3 px-3 text-right tabular-nums whitespace-nowrap">
                      {formatRupiah(product.price)}
                    </td>
                    <td className="hidden md:table-cell py-3 px-3">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full border text-[11px] font-medium ${STATUS_BADGE[product.status]}`}
                      >
                        {STATUS_LABEL[product.status]}
                      </span>
                    </td>
                    <td className="hidden md:table-cell py-3 px-3 text-right tabular-nums whitespace-nowrap">
                      {product.stock}
                      {product.unallocated > 0 && (
                        <span className="block text-[11px] text-text-secondary whitespace-nowrap">
                          sisa {product.unallocated}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col sm:flex-row justify-end items-end gap-2">
                        <button
                          type="button"
                          onClick={() => openForm(product)}
                          aria-label={`Ubah ${product.name}`}
                          title="Ubah"
                          className="w-9 h-9 rounded-full border border-border-subtle hover:border-brand-primary inline-flex items-center justify-center"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        {isOwner && (
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product.id}
                          aria-label={`Hapus ${product.name}`}
                          title="Hapus"
                          className="w-9 h-9 rounded-full border border-red-200 text-red-700 hover:bg-red-50 inline-flex items-center justify-center disabled:opacity-50"
                        >
                          {deletingId === product.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
