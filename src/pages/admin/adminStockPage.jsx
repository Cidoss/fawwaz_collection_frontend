import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { PRODUCT_SIZES } from '../../data/StoreContent';
import { allocateStock, fetchAllProducts } from '../../service/api';
import { PageError, PageLoading } from '../../components/PageAsyncState';

export default function AdminStockPage({ onCatalogChanged = () => {} }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [allocForm, setAllocForm] = useState({ S: 0, M: 0, L: 0, XL: 0, XXL: 0 });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const openAllocate = (product) => {
    setSelectedId(product.id);
    setAllocForm({ S: 0, M: 0, L: 0, XL: 0, XXL: 0 });
    setFeedback({ type: '', text: '' });
  };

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

  const handleSaveAllocation = async (e) => {
    e.preventDefault();
    // Hanya ukuran yang diisi lebih dari 0 yang dikirim
    const allocations = Object.fromEntries(
      Object.entries(allocForm).filter(([, qty]) => qty > 0)
    );
    setIsSaving(true);
    try {
      const updated = await allocateStock(selectedId, allocations);
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setFeedback({ type: 'success', text: `Alokasi stok "${updated.name}" berhasil disimpan.` });
      setSelectedId(null);
      onCatalogChanged();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <PageLoading message="Memuat matriks stok..." />;
  if (loadError) {
    return <PageError title="Gagal Memuat Stok" error={loadError} onRetry={loadProducts} />;
  }

  const selectedProduct = products.find((p) => p.id === selectedId);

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

      {selectedProduct && (
        <form
          onSubmit={handleSaveAllocation}
          className="rounded-3xl bg-bg-surface border border-brand-primary/40 p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl text-text-primary">
                Alokasi Stok: {selectedProduct.name}
              </h2>
              <p className="text-xs text-text-secondary">
                Sisa belum dialokasikan: <strong>{selectedProduct.unallocated} unit</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="text-xs text-text-secondary hover:text-text-primary underline"
            >
              Batal
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {PRODUCT_SIZES.map((size) => (
              <div key={size} className="space-y-1">
                <label
                  htmlFor={`allocation-${selectedId}-${size}`}
                  className="block text-xs font-medium text-text-primary"
                >
                  Tambah {size}
                </label>
                <input
                  id={`allocation-${selectedId}-${size}`}
                  name={`allocation-${size}`}
                  type="number"
                  min={0}
                  max={selectedProduct.unallocated}
                  value={allocForm[size]}
                  onChange={(e) =>
                    setAllocForm((prev) => ({
                      ...prev,
                      [size]: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full h-11 px-3 rounded-xl bg-bg-primary border border-text-secondary text-sm text-right"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center gap-2 disabled:opacity-60"
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            Simpan Alokasi
          </button>
        </form>
      )}

      <div className="rounded-3xl bg-bg-surface border border-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-text-secondary">
                <th className="py-3.5 px-4 font-medium min-w-[220px]">Varian</th>
                {PRODUCT_SIZES.map((size) => (
                  <th key={size} className="py-3.5 px-3 font-medium text-right">
                    {size}
                  </th>
                ))}
                <th className="py-3.5 px-3 font-medium text-right">Sisa</th>
                <th className="py-3.5 px-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={PRODUCT_SIZES.length + 3}
                    className="px-4 py-8 text-center text-sm text-text-secondary"
                  >
                    Belum ada varian produk untuk ditampilkan.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-b border-border-subtle last:border-b-0">
                    <td className="py-3 px-4 font-medium text-text-primary">{product.name}</td>
                    {PRODUCT_SIZES.map((size) => {
                      const qty = product.skuStock?.[size] ?? 0;
                      return (
                        <td
                          key={size}
                          className={`py-3 px-3 text-right tabular-nums ${
                            qty === 0 ? 'text-text-secondary' : 'font-semibold text-text-primary'
                          }`}
                        >
                          {qty}
                        </td>
                      );
                    })}
                    <td className="py-3 px-3 text-right tabular-nums font-semibold text-brand-primary">
                      {product.unallocated}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        disabled={product.unallocated <= 0}
                        onClick={() => openAllocate(product)}
                        className="h-9 px-4 rounded-full border border-border-subtle hover:border-brand-primary disabled:opacity-40 text-[11px] font-medium"
                      >
                        Alokasikan
                      </button>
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