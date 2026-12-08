import { Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductPurchaseForm({
  selectedSize,
  onSelectSize,
  quantity,
  onChangeQuantity,
  onAddToCart,
}) {
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="space-y-6 pt-2">
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Pilih Ukuran
          </span>
          <span className="text-xs text-text-secondary">Ukuran dipilih: {selectedSize}</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {sizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(size)}
                className={`w-[60px] h-[48px] rounded-xl text-xs font-semibold border transition-colors ${
                  isSelected
                    ? 'bg-text-primary text-white border-text-primary'
                    : 'bg-white text-text-primary border-border-subtle hover:border-text-primary'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* atur jumlah pembelian (- / +) */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-text-primary mb-2.5">
          Jumlah Pembelian
        </span>

        <div className="inline-flex items-center rounded-full border border-border-subtle bg-white p-1">
          <button
            type="button"
            onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
            aria-label="Kurangi jumlah"
            className="w-9 h-9 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-12 text-center text-sm font-semibold text-text-primary">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onChangeQuantity(quantity + 1)}
            aria-label="Tambah jumlah"
            className="w-9 h-9 rounded-full hover:bg-bg-surface flex items-center justify-center text-text-primary transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Button Tambah ke Keranjang */}
      <button
        type="button"
        onClick={onAddToCart}
        className="w-full h-[54px] rounded-full bg-brand-primary hover:bg-brand-primary-hover active:bg-text-primary text-white text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>Tambah ke Keranjang</span>
      </button>
    </div>
  );
}
