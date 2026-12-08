import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ProductCard from './product/ProductCard';

export default function RecommendationsSection({
  products = [],
  favoriteIds = [],
  onToggleFavorite,
  title = 'Rekomendasi Hari Ini',
  subtitle = 'Pilihan motif batik terfavorit yang baru turun di etalase toko',
  showHeaderEyebrow = true,
  layout = 'carousel',
}) {
  const displayedProducts =
    layout === 'grid' ? products.slice(0, 5) : products.slice(0, 3);

  return (
    <section
      id="rekomendasi-hari-ini"
      className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-14 pb-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          {showHeaderEyebrow && (
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
              DIPILIH DENGAN SEPENUH HATI
            </p>
          )}
          <h2 className="font-display text-3xl sm:text-4xl text-text-primary">{title}</h2>
          {subtitle && <p className="text-sm text-text-secondary mt-1.5">{subtitle}</p>}
        </div>

        <Link
          to="/koleksi/wanita"
          className="text-xs font-medium text-brand-primary hover:text-brand-primary-hover inline-flex items-center gap-1 self-start sm:self-auto"
        >
          <span>Lihat Semua</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 text-center">
          <p className="text-sm text-text-secondary">Belum ada produk rekomendasi.</p>
        </div>
      ) : (
        <div
          className={
            layout === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              variant="recommendation"
            />
          ))}
        </div>
      )}
    </section>
  );
}