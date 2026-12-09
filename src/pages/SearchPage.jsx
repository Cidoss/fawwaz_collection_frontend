import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { INITIAL_CATALOG } from '../data/Catalog';
import ProductGrid from '../component/product/ProductGrid';

export default function SearchPage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.motifSubtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [catalog, query]);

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

      <div className="relative max-w-xl">
        <Search className="w-4 h-4 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama motif, warna, blus, tunik, atau kemeja..."
          className="w-full h-12 pl-11 pr-4 rounded-full bg-bg-surface border border-border-subtle text-sm focus:outline-none focus:border-brand-primary"
        />
      </div>

      <ProductGrid
        products={results}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}