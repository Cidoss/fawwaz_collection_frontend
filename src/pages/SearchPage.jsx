import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { INITIAL_CATALOG } from '../data/Catalog';
import ProductGrid from '../components/product/ProductGrid';
import LoadMoreButton from '../components/product/LoadMoreButton';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useLoadMore } from '../hooks/useLoadMore';

const PRODUCTS_PER_PAGE = 8;

export default function SearchPage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const [query, setQuery] = useState('');
  // filter baru jalan 300 ms setelah berhenti ngetik, bukan tiap huruf
  const debouncedQuery = useDebouncedValue(query, 300);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.motifSubtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [catalog, debouncedQuery]);

  const { visibleItems, total, hasMore, loadMore } = useLoadMore(
    results,
    PRODUCTS_PER_PAGE,
    debouncedQuery
  );

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          PENCARIAN KOLEKSI
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Temukan Motif Pilihan
        </h1>
      </div>

      <div className="relative max-w-xl space-y-2">
        <label htmlFor="catalog-search" className="block text-sm font-medium text-text-primary">
          Cari produk
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2"
          />
          <input
            id="catalog-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nama motif, warna, blus, tunik, atau kemeja"
            className="w-full h-12 pl-11 pr-4 rounded-full bg-bg-surface border border-border-subtle text-sm focus:border-brand-primary"
          />
        </div>
      </div>

      {results.length === 0 ? (
        <div
          role="status"
          className="rounded-3xl bg-bg-surface border border-border-subtle p-8 text-center space-y-3"
        >
          <h2 className="font-display text-xl text-text-primary">
            Tidak ada produk yang cocok
          </h2>
          <p className="text-sm text-text-secondary">
            Coba kata kunci lain atau hapus pencarian untuk melihat semua produk.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="h-11 px-6 rounded-full bg-brand-primary text-white text-xs font-medium"
          >
            Hapus pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <ProductGrid
            products={visibleItems}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
            showGroupHeadings={false}
          />
          {hasMore && (
            <LoadMoreButton shown={visibleItems.length} total={total} onClick={loadMore} />
          )}
        </div>
      )}
    </div>
  );
}