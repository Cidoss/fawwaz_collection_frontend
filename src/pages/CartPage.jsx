import { Link } from 'react-router-dom';
import { INITIAL_CATALOG } from '../data/Catalog';
import CartList from '../components/CartList';
import CartSummary from '../components/CartSummary';

export default function CartPage({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  onUpdateQuantity = () => {},
  onRemoveLine = () => {},
}) {
  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          KERANJANG BELANJA
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Keranjang Anda
        </h1>
      </div>

      {cartLines.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-10 text-center space-y-4">
          <p className="font-display text-2xl text-text-primary">Keranjang masih kosong</p>
          <Link
            to="/koleksi/wanita"
            className="h-12 px-7 rounded-full bg-brand-primary text-white text-xs font-medium inline-flex items-center"
          >
            Jelajahi Koleksi Wanita
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <CartList
              catalog={catalog}
              cartLines={cartLines}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveLine={onRemoveLine}
            />
          </div>
          <div className="lg:col-span-4 space-y-4">
            <CartSummary catalog={catalog} cartLines={cartLines} />
            <Link
              to="/ringkasan"
              className="w-full h-[52px] rounded-full border border-border-subtle bg-bg-primary hover:border-brand-primary text-text-primary text-xs font-medium inline-flex items-center justify-center"
            >
              Tinjau Pesanan
            </Link>
            <Link
              to="/checkout"
              className="w-full h-[52px] rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center"
            >
              Lanjut ke Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}