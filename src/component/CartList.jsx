import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatRupiah } from '../data/Catalog';

export default function CartList({
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  totalEstimate = 0,
  ownerLabel,
}) {
  return (
    <div className="space-y-6">
      {ownerLabel && (
        <p className="text-xs font-medium text-brand-secondary">{ownerLabel}</p>
      )}

      {cartItems.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 space-y-4">
          <p className="text-sm text-text-secondary">
            Keranjang Anda masih kosong. Pilih motif yang Anda sukai dari koleksi.
          </p>
          <p className="text-base font-medium text-text-primary">
            Subtotal: menunggu konfirmasi toko
          </p>
          <p className="text-xs text-text-secondary">
            Biaya kirim dan metode pembayaran disepakati setelah stok tersedia.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/koleksi/wanita"
              className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
            >
              Jelajahi Koleksi Wanita
            </Link>
            <Link
              to="/konsultasi"
              className="h-11 px-6 rounded-full bg-white border border-border-subtle text-text-primary text-xs font-medium inline-flex items-center justify-center"
            >
              Konsultasi Toko
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="space-y-4">
            {cartItems.map(({ product, size, quantity }) => (
              <div
                key={`${product.id}-${size}`}
                className="rounded-3xl bg-bg-surface border border-border-subtle p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-24 rounded-2xl object-cover bg-white shrink-0"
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
                      onClick={() => onUpdateQuantity(product.id, size, quantity - 1)}
                      aria-label="Kurangi kuantitas"
                      className="w-8 h-8 rounded-full hover:bg-bg-surface flex items-center justify-center"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, size, quantity + 1)}
                      aria-label="Tambah kuantitas"
                      className="w-8 h-8 rounded-full hover:bg-bg-surface flex items-center justify-center"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(product.id, size)}
                    aria-label="Hapus item"
                    className="p-2 text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-bg-surface border border-border-subtle p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-text-secondary">Estimasi Total Sementara</p>
              <p className="text-lg font-semibold text-text-primary mt-0.5">
                {formatRupiah(totalEstimate)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/ringkasan"
                className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
              >
                Tinjau Ringkasan
              </Link>
              <Link
                to="/konsultasi"
                className="h-11 px-6 rounded-full bg-brand-secondary text-white text-xs font-medium inline-flex items-center justify-center"
              >
                Konsultasi WhatsApp
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}