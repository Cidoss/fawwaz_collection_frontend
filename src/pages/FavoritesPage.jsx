import { Link } from 'react-router-dom';
import { INITIAL_CATALOG } from '../data/Catalog';
import FavoriteList from '../components/FavoriteList';

export default function FavoritesPage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const items = catalog.filter((item) => favoriteIds.includes(item.id));

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          FAWWAZ COLLECTION
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Pilihan yang Anda simpan
        </h1>
        <p className="text-sm text-text-secondary">
          Simpan motif favorit, lalu bandingkan sebelum bertanya ke toko.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Belum ada favorit. Ketuk hati pada produk untuk menyimpannya.
          </p>
          <Link
            to="/koleksi/wanita"
            className="w-full h-12 rounded-2xl bg-bg-surface border border-border-subtle px-5 text-xs font-medium text-brand-primary inline-flex items-center"
          >
            Lanjut jelajahi koleksi
          </Link>
        </div>
      ) : (
        <FavoriteList items={items} onRemoveFavorite={onToggleFavorite} />
      )}
    </div>
  );
}