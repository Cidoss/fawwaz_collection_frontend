import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCT_SIZES } from '../../data/StoreContent';
import { getFirstAvailableSize, getSellableStock, getSizeStock } from '../../utils/stock';

export default function ProductPurchaseForm({ product, onAddToCart = () => {} }) {
  const [selectedSize, setSelectedSize] = useState(
    () => getFirstAvailableSize(product) ?? 'M'
  );
  const [quantity, setQuantity] = useState(1);
  const [stockNotice, setStockNotice] = useState('');

  const productName = product?.name || 'Produk ini';
  const sizeStock = getSizeStock(product, selectedSize);
  const isSoldOut = getSellableStock(product) === 0;

  const handleSelectSize = (size) => {
    setSelectedSize(size);
    setStockNotice('');
    // Jumlah tidak boleh melebihi stok ukuran yang baru dipilih
    setQuantity((prev) => Math.max(1, Math.min(prev, getSizeStock(product, size) || 1)));
  };

  const handleDecrease = () => {
    setStockNotice('');
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    if (quantity + 1 > sizeStock) {
      setStockNotice(`Stok ${productName} ukuran ${selectedSize} hanya tersisa ${sizeStock}.`);
      return;
    }
    setStockNotice('');
    setQuantity((prev) => prev + 1);
  };

  const handleAddClick = () => {
    if (sizeStock < 1) {
      setStockNotice(`Ukuran ${selectedSize} sedang habis. Pilih ukuran lain atau tanya CS.`);
      return;
    }
    onAddToCart({ variantId: product?.id, size: selectedSize, quantity, product });
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Pemilih Ukuran S–XXL */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Pilih Ukuran
          </span>
          <span className="text-xs text-text-secondary">
            Ukuran dipilih: <strong className="text-text-primary">{selectedSize}</strong>
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {PRODUCT_SIZES.map((size) => {
            const isSelected = selectedSize === size;
            const stock = getSizeStock(product, size);
            const isEmpty = stock === 0;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Ukuran ${size}, ${isEmpty ? 'habis' : `stok ${stock}`}`}
                onClick={() => handleSelectSize(size)}
                className={`w-[60px] h-[52px] rounded-xl text-xs font-semibold border transition-colors flex flex-col items-center justify-center leading-tight ${
                  isSelected
                    ? 'bg-text-primary text-white border-text-primary shadow-sm'
                    : isEmpty
                      ? 'bg-bg-surface text-text-secondary border-border-subtle line-through decoration-1'
                      : 'bg-white text-text-primary border-border-subtle hover:border-text-primary'
                }`}
              >
                <span>{size}</span>
                <span className="text-[9px] font-normal no-underline opacity-80">
                  {isEmpty ? 'habis' : stock}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stepper Kuantitas (- / +) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="block text-xs font-semibold uppercase tracking-wider text-text-primary">
            Jumlah Pembelian
          </span>
          <span className="text-xs text-text-secondary">
            Stok ukuran {selectedSize}: {sizeStock} pcs
          </span>
        </div>

        <div className="inline-flex items-center rounded-full border border-border-subtle bg-white p-1">
          <button
            type="button"
            onClick={handleDecrease}
            aria-label="Kurangi jumlah"
            disabled={quantity <= 1}
            className="w-11 h-11 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors disabled:opacity-40"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-12 text-center text-sm font-semibold text-text-primary">
            {quantity}
          </span>
          <button
            type="button"
            onClick={handleIncrease}
            aria-label="Tambah jumlah"
            disabled={quantity >= sizeStock}
            className="w-11 h-11 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors disabled:opacity-40"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {stockNotice && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 flex items-center gap-2 text-xs text-red-700"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{stockNotice}</span>
          </div>
        )}
      </div>

      {/* Tombol CTA Tambah ke Keranjang */}
      <button
        type="button"
        onClick={handleAddClick}
        disabled={sizeStock < 1}
        className="w-full h-[54px] rounded-full bg-brand-primary hover:bg-brand-primary-hover active:bg-text-primary text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-50 disabled:hover:bg-brand-primary"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>
          {sizeStock < 1
            ? `Ukuran ${selectedSize} Habis`
            : `Tambah ke Keranjang (${selectedSize} · ${quantity} pcs)`}
        </span>
      </button>

      {isSoldOut && (
        <p className="text-xs text-text-secondary">
          Stok semua ukuran sedang disiapkan.{' '}
          <Link to="/cs" className="text-brand-primary underline">
            Tanyakan ketersediaan ke CS
          </Link>
          .
        </p>
      )}
    </div>
  );
}
