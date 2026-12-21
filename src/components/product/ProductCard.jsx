import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight, ArrowRight } from 'lucide-react';
import { formatRupiah } from '../../data/Catalog';

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  variant = 'catalog',
}) {
  return (
    <article className="group flex flex-col">
      {/* Foto Produk 3:4 */}
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle/60">
        <Link to={`/produk/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full aspect-[3/4] object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        {/* Tombol Simpan ke Favorit */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-95"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-brand-primary text-brand-primary' : 'text-text-primary'
            }`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      {/* Metadata & Judul */}
      <div className="pt-3.5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] text-text-secondary">{product.materialMeta}</p>
          <Link
            to={`/produk/${product.id}`}
            className="block mt-1 text-[14px] font-medium text-text-primary leading-snug hover:text-brand-primary transition-colors"
          >
            {product.shortTitle}
            <span className="block text-text-primary/90 font-normal">
              {product.motifSubtitle}
            </span>
          </Link>
        </div>

        {/* Harga & Arahkan ke Detail */}
        <div className="pt-3 mt-3 border-t border-border-subtle flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-text-primary">
              {formatRupiah(product.price)}
            </span>
            <span className="block text-[11px] text-brand-primary">Tanya harga &amp; stok</span>
          </div>
          <Link
            to={`/produk/${product.id}`}
            className="text-brand-primary hover:translate-x-0.5 transition-transform"
            aria-label={`Lihat detail ${product.name}`}
          >
            {variant === 'recommendation' ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowRight className="w-4 h-4" />
            )}
          </Link>
        </div>
      </div>
    </article>
  );
}