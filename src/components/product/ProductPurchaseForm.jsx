import { useEffect, useState } from 'react';
import { AlertCircle, Minus, Plus, ShoppingBag } from 'lucide-react';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ProductPurchaseForm({
  product,
  productName,
  maxStock,
  onAddToCart = () => {},
}) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [stockNotice, setStockNotice] = useState('');

  const resolvedName = productName || product?.name || 'Produk ini';
  const resolvedStock = maxStock ?? product?.stock ?? 10;

  // Reset ukuran ke 'M' dan jumlah ke 0 setiap berpindah ke produk lain
  useEffect(() => {
    setSelectedSize('M');
    setQuantity(1);
    setStockNotice('');
  }, [product?.id]);

  const handleDecrease = () => {
    setStockNotice('');
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    if (quantity + 1 > resolvedStock) {
      setStockNotice(`Produk ${resolvedName} hanya tersisa ${resolvedStock}`);
      return;
    }
    setStockNotice('');
    setQuantity((prev) => prev + 1);
  };

  const handleAddClick = () => {
    if (resolvedStock < 1) {
      setStockNotice(`Produk ${resolvedName} sedang tidak tersedia.`);
      return;
    }
    onAddToCart({
      variantId: product?.id,
      size: selectedSize,
      quantity,
    });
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
          {SIZES.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSize(size)}
                className={`w-[60px] h-[48px] rounded-xl text-xs font-semibold border transition-colors ${
                  isSelected
                    ? 'bg-text-primary text-white border-text-primary shadow-sm'
                    : 'bg-white text-text-primary border-border-subtle hover:border-text-primary'
                }`}
              >
                {size}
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
            Stok tersedia: {resolvedStock} pcs
          </span>
        </div>

        <div className="inline-flex items-center rounded-full border border-border-subtle bg-white p-1">
          <button
            type="button"
            onClick={handleDecrease}
            aria-label="Kurangi jumlah"
            disabled={quantity <= 1}
            className="w-11 h-11 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors"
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
            disabled={quantity >= resolvedStock}
            className="w-11 h-11 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors"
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
        disabled={resolvedStock < 1}
        className="w-full h-[54px] rounded-full bg-brand-primary hover:bg-brand-primary-hover active:bg-text-primary text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>
          {resolvedStock < 1
            ? 'Stok Habis'
            : `Tambah ke Keranjang (${selectedSize} · ${quantity} pcs)`}
        </span>
      </button>
    </div>
  );
}