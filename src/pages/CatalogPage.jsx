import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATALOG_GROUP_ORDER } from '../data/StoreContent';
import { fetchProducts } from '../service/api';
import { PageError, PageLoading } from '../components/PageAsyncState';
import ProductGrid from '../components/product/ProductGrid';
import LoadMoreButton from '../components/product/LoadMoreButton';
import { useLoadMore } from '../hooks/useLoadMore';

const PRODUCTS_PER_GROUP = 4;

// tiap kelompok punya hitungan "muat lebih banyak" sendiri
function CatalogGroupSection({ group, favoriteIds, onToggleFavorite }) {
  const { visibleItems, total, hasMore, loadMore } = useLoadMore(group.items, PRODUCTS_PER_GROUP);

  return (
    <section className="space-y-5">
      <div className="border-b border-border-subtle pb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl sm:text-[28px] text-text-primary">
          {group.groupName}
        </h2>
        <span className="text-xs text-text-secondary">
          {group.items[0]?.groupSubtitle || `${total} pilihan warna dan motif`}
        </span>
      </div>

      <ProductGrid
        products={visibleItems}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        showGroupHeadings={false}
      />
      {hasMore && (
        <LoadMoreButton shown={visibleItems.length} total={total} onClick={loadMore} />
      )}
    </section>
  );
}

export default function CatalogPage({
  category = 'wanita',
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCatalog = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar koleksi batik.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [category, loadCatalog]);

  const isWomenCatalog = category === 'wanita';

  const groupedCatalog = useMemo(() => {
    if (!isWomenCatalog) return [];
    return CATALOG_GROUP_ORDER.map((groupName) => ({
      groupName,
      items: products.filter((item) => item.group === groupName),
    })).filter((group) => group.items.length > 0);
  }, [products, isWomenCatalog]);

  if (isLoading) {
    return <PageLoading message={`Memuat Koleksi ${category}...`} />;
  }

  if (error) {
    return (
      <PageError
        title="Gagal Memuat Koleksi"
        error={error}
        onRetry={loadCatalog}
      />
    );
  }

  const isEmpty = !isWomenCatalog || groupedCatalog.length === 0;

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-12">
      <div className="max-w-2xl space-y-2.5">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          KOLEKSI {category.toUpperCase()}
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary capitalize">
          Koleksi Batik {category}
        </h1>
      </div>

      {isEmpty ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-10 text-center space-y-4">
          <p className="font-display text-2xl text-text-primary">Belum ada data Produk</p>
          <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
            Silakan telusuri koleksi batik wanita yang sudah tersedia atau hubungi CS untuk
            informasi lebih lanjut.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/koleksi/wanita"
              className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
            >
              Lihat Koleksi Wanita
            </Link>
            <Link
              to="/cs"
              className="h-11 px-6 rounded-full border border-border-subtle bg-bg-primary text-text-primary text-xs font-medium inline-flex items-center justify-center"
            >
              Hubungi CS
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-14">
          {groupedCatalog.map((group) => (
            <CatalogGroupSection
              key={group.groupName}
              group={group}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}