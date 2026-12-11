import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_CATALOG, formatRupiah } from '../data/Catalog';

export default function CartSummary({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  cartItems,
  ownerLabel,
}) {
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

  const totalUnits = resolvedItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalEstimate = resolvedItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return (
    <div className="space-y-6">
      {ownerLabel && (
        <p className="text-xs font-medium text-brand-secondary">{ownerLabel}</p>
      )}

      {resolvedItems.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6">
          <p className="text-sm text-text-secondary">
            Belum ada item di ringkasan pesanan. Tambahkan produk ke keranjang terlebih dahulu.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <h2 className="font-display text-xl text-text-primary">Ringkasan Pesanan</h2>
            <span className="text-xs text-text-secondary">{totalUnits} pcs</span>
          </div>

          <div className="space-y-3">
            {resolvedItems.map(({ product, size, quantity }) => (
              <div
                key={`${product.id}-${size}`}
                className="flex items-start justify-between gap-4 text-xs border-b border-border-subtle/70 pb-3 last:border-none last:pb-0"
              >
                <div>
                  <p className="font-medium text-text-primary">{product.name}</p>
                  <p className="text-text-secondary mt-0.5">
                    Ukuran {size} × {quantity} pcs ({formatRupiah(product.price)}/pcs)
                  </p>
                </div>
                <span className="font-semibold text-text-primary shrink-0">
                  {formatRupiah(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">
              Estimasi Total Sementara
            </span>
            <span className="text-base font-semibold text-brand-primary">
              {formatRupiah(totalEstimate)}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-text-primary">Langkah berikutnya</h3>
        <ol className="list-decimal list-inside text-xs text-text-secondary space-y-1">
          <li>Pastikan motif, ukuran, dan jumlah unit sudah sesuai.</li>
          <li>Kirim daftar pilihan ke WhatsApp resmi toko untuk cek stok &amp; ongkir.</li>
          <li>Lakukan pembayaran setelah mendapat konfirmasi dari toko.</li>
        </ol>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/konsultasi"
          className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
        >
          Lanjut ke Konsultasi WhatsApp
        </Link>
        <Link
          to="/keranjang"
          className="h-12 px-6 rounded-full bg-bg-surface hover:bg-border-subtle/70 text-brand-primary text-xs font-medium inline-flex items-center justify-center"
        >
          Ubah Keranjang
        </Link>
      </div>
    </div>
  );
}