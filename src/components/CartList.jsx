import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Minus, Plus, Trash2 } from 'lucide-react';
import { INITIAL_CATALOG, formatRupiah } from '../data/Catalog';
import { getSizeStock } from '../utils/stock';

export default function CartList({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  cartItems,
  onUpdateQuantity = () => {},
  onRemoveLine = () => {},
  onRemoveItem,
  ownerLabel,
}) {
  const [stockWarning, setStockWarning] = useState('');

  // Gabungkan cartLines dengan data produk dari catalog (atau pakai cartItems jika dikirim langsung)
  const resolvedItems = useMemo(() => {
    if (Array.isArray(cartItems) && cartItems.length > 0) {
      return cartItems;
    }

    return cartLines
      .map((line) => {
        const product = catalog.find((item) => item.id === line.variantId);
        if (!product) return null;
        return {
          product,
          size: line.size,
          quantity: line.quantity,
        };
      })
      .filter(Boolean);
  }, [cartItems, cartLines, catalog]);

  const handleRemove = onRemoveLine || onRemoveItem || (() => {});

  const handleStepQuantity = (product, size, nextQty) => {
    const maxStock = getSizeStock(product, size);
    if (nextQty > maxStock) {
      setStockWarning(`Stok ${product.name} ukuran ${size} hanya tersisa ${maxStock}`);
      return;
    }
    setStockWarning('');
    onUpdateQuantity(product.id, size, nextQty);
  };

  return (
    <div className="space-y-4">
      {ownerLabel && (
        <p className="text-xs font-medium text-brand-secondary">{ownerLabel}</p>
      )}

      {stockWarning && (
        <div
          role="alert"
          className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-xs text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{stockWarning}</span>
        </div>
      )}

      {resolvedItems.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 space-y-4">
          <p className="text-sm text-text-secondary">
            Keranjang Anda masih kosong. Pilih motif yang Anda sukai dari koleksi.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/koleksi/wanita"
              className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
            >
              Jelajahi Koleksi Wanita
            </Link>
            <Link
              to="/cs"
              className="h-11 px-6 rounded-full bg-white border border-border-subtle text-text-primary text-xs font-medium inline-flex items-center justify-center"
            >
              Hubungi CS
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {resolvedItems.map(({ product, size, quantity }) => (
            <div
              key={`${product.id}-${size}`}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.image}
                  loading="lazy"
                  decoding="async"
                  alt={product.name}
                  className="w-20 h-24 aspect-[5/6] rounded-2xl object-cover bg-white shrink-0"
                />
                <div>
                  <h2 className="text-sm font-medium text-text-primary">{product.name}</h2>
                  <p className="text-xs text-text-secondary mt-1">
                    Ukuran: <strong className="text-text-primary">{size}</strong> · Satuan:{' '}
                    {formatRupiah(product.price)}
                  </p>
                  <p className="text-xs font-semibold text-brand-primary mt-1.5">
                    Subtotal: {formatRupiah(product.price * quantity)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <div className="inline-flex items-center rounded-full bg-white border border-border-subtle p-1">
                  <button
                    type="button"
                    onClick={() => handleStepQuantity(product, size, quantity - 1)}
                    aria-label="Kurangi kuantitas"
                    className="w-8 h-8 rounded-full hover:bg-bg-surface flex items-center justify-center"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-xs font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => handleStepQuantity(product, size, quantity + 1)}
                    aria-label="Tambah kuantitas"
                    className="w-8 h-8 rounded-full hover:bg-bg-surface flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStockWarning('');
                    handleRemove(product.id, size);
                  }}
                  aria-label="Hapus item"
                  className="p-2 text-text-secondary hover:text-brand-primary transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}