import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProductCard from './product/ProductCard';

export default function RecommendationsSection({
  products = [],
  favoriteIds = [],
  onToggleFavorite,
  title = 'Rekomendasi Hari Ini',
  subtitle = 'Pilihan motif batik dari koleksi Fawwaz Collection.',
  showHeaderEyebrow = true,
  layout = 'carousel',
}) {
  const carouselRef = useRef(null);
  const displayedProducts = products.slice(0, 5);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const atStart = carousel.scrollLeft <= 1;
    const atEnd = carousel.scrollLeft >= maxScroll - 1;
    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    const slideDistance =
      (carousel.firstElementChild?.getBoundingClientRect().width || carousel.clientWidth * 0.9) +
      gap;
    const nextPosition = direction > 0
      ? atEnd
        ? 0
        : Math.min(carousel.scrollLeft + slideDistance, maxScroll)
      : atStart
        ? maxScroll
        : Math.max(carousel.scrollLeft - slideDistance, 0);
    carousel.scrollTo({
      left: nextPosition,
      behavior: 'auto',
    });
  };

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

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            to="/koleksi/wanita"
            className="text-xs font-medium text-brand-primary hover:text-brand-primary-hover inline-flex items-center gap-1"
          >
            <span>Lihat Semua</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          {layout === 'carousel' && displayedProducts.length > 3 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Lihat rekomendasi sebelumnya"
                className="w-11 h-11 rounded-full border border-border-subtle bg-bg-primary text-text-primary hover:border-brand-primary inline-flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Lihat rekomendasi berikutnya"
                className="w-11 h-11 rounded-full border border-border-subtle bg-bg-primary text-text-primary hover:border-brand-primary inline-flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-8 text-center">
          <p className="text-sm text-text-secondary">Belum ada produk rekomendasi.</p>
        </div>
      ) : (
        layout === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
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
        ) : (
          <div
            ref={carouselRef}
            role="region"
            aria-label={`${title}, ${displayedProducts.length} produk`}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-4 lg:gap-6"
          >
            {displayedProducts.map((product) => (
              <div
                key={product.id}
                className="min-w-0 shrink-0 basis-[88%] snap-start sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-1rem)]"
              >
                <ProductCard
                  product={product}
                  isFavorite={favoriteIds.includes(product.id)}
                  onToggleFavorite={onToggleFavorite}
                  variant="recommendation"
                />
              </div>
            ))}
          </div>
        )
      )}
    </section>
  );
}