import { Link } from 'react-router-dom';
import CartSummary from '../components/CartSummary';
import { INITIAL_CATALOG } from '../data/Catalog';

export default function OrderSummaryPage({
  catalog = INITIAL_CATALOG,
  cartLines = [],
}) {
  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          SEBELUM KONSULTASI
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Ringkasan Pesanan
        </h1>
        <p className="text-sm text-text-secondary">
          Periksa motif, ukuran, jumlah, dan estimasi total sebelum menghubungi toko.
        </p>
      </div>

      {cartLines.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl text-text-primary">
              Belum ada item untuk ditinjau
            </h2>
            <p className="text-sm text-text-secondary">
              Pilih motif dan ukuran terlebih dahulu untuk melihat ringkasan pesanan.
            </p>
          </div>
          <Link
            to="/koleksi/wanita"
            className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
          >
            Lihat Koleksi Wanita
          </Link>
        </div>
      ) : (
        <CartSummary catalog={catalog} cartLines={cartLines} />
      )}
    </div>
  );
}
