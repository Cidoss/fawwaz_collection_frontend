import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_CATALOG } from '../data/Catalog';
import { CATALOG_GROUP_ORDER } from '../data/StoreContent';
import ProductGrid from '../components/product/ProductGrid';
import AddProductForm from '../components/product/AddProductForm';

export default function CatalogPage({
  category = 'wanita',
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
  onAddProduct = () => {},
  currentUser = null,
  onRequestLogin = () => {},
}) {
  const isWomen = category === 'wanita';

  const groupedItems = useMemo(() => {
    if (!isWomen) return [];
    return CATALOG_GROUP_ORDER.map((group) => ({
      group,
      items: catalog.filter((item) => item.group === group),
    })).filter((g) => g.items.length > 0);
  }, [catalog, isWomen]);

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-12">
      <div className="max-w-2xl space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          KOLEKSI {category.toUpperCase()}
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          {isWomen ? 'Koleksi Batik Wanita' : `Koleksi ${category}`}
        </h1>
        <p className="text-sm text-text-secondary">
          {isWomen
            ? 'Blus batik doby, tunik kombinasi toyobo, dan kemeja batik kerah rempel pilihan.'
            : 'Kategori ini belum menampilkan daftar produk aktif. Silakan lihat koleksi wanita atau hubungi CS.'}
        </p>
      </div>

      {isWomen && (
        currentUser ? (
          <AddProductForm onAddProduct={onAddProduct} />
        ) : (
          <div className="rounded-2xl bg-bg-surface border border-border-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-secondary">
              Login diperlukan untuk menambahkan produk ke katalog.
            </p>
            <button
              type="button"
              onClick={onRequestLogin}
              className="h-11 px-5 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium transition-colors"
            >
              Login atau daftar
            </button>
          </div>
        )
      )}

      {!isWomen || groupedItems.length === 0 ? (
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-10 text-center space-y-4">
          <p className="font-display text-2xl text-text-primary">Belum ada data Produk</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/koleksi/wanita"
              className="h-11 px-6 rounded-full bg-brand-primary text-white text-xs font-medium inline-flex items-center"
            >
              Lihat Koleksi Wanita
            </Link>
            <Link
              to="/cs"
              className="h-11 px-6 rounded-full border border-border-subtle bg-bg-primary text-text-primary text-xs font-medium inline-flex items-center"
            >
              Hubungi CS
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedItems.map((section) => (
            <section key={section.group} className="space-y-5">
              <ProductGrid
                products={section.items}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
              />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}