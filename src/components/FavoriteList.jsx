import { Link } from 'react-router-dom';
import { HeartOff } from 'lucide-react';
import { formatRupiah } from '../data/Catalog';

export default function FavoritesList({ items = [], onRemoveFavorite, ownerLabel }) {
  return (
    <div className="space-y-6">
      {ownerLabel && (
        <p className="text-xs font-medium text-brand-secondary">{ownerLabel}</p>
      )}

      {items.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 space-y-3">
          <div className="w-10 h-10 rounded-full bg-white border border-border-subtle flex items-center justify-center text-brand-primary">
            <HeartOff className="w-4 h-4" />
          </div>
          <p className="font-display text-xl text-text-primary">Belum ada favorit</p>
          <p className="text-sm text-text-secondary">
            Ketuk ikon hati pada kartu atau halaman detail produk untuk menyimpan motif pilihan.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((product) => (
            <article
              key={product.id}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-4 flex items-center gap-4"
            >
              <Link
                to={`/produk/${product.id}`}
                className="w-20 h-24 rounded-2xl overflow-hidden bg-white shrink-0 block"
              >
                <img
                  src={product.image}
                  loading="lazy"
                  decoding="async"
                  alt={product.name}
                  className="w-full h-full aspect-[5/6] object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-text-secondary">{product.materialMeta}</p>
                <h2 className="text-sm font-medium text-text-primary truncate mt-0.5">
                  {product.name}
                </h2>
                <p className="text-xs font-semibold text-brand-primary mt-1">
                  {formatRupiah(product.price)}
                </p>

                <div className="flex items-center gap-4 mt-3">
                  <Link
                    to={`/produk/${product.id}`}
                    className="text-xs font-medium text-text-primary underline hover:text-brand-primary"
                  >
                    Lihat Detail
                  </Link>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(product.id)}
                    className="text-xs text-text-secondary hover:text-brand-primary transition-colors"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}