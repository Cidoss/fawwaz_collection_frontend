import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { INITIAL_CATALOG } from './data/catalog';
import HeaderNavbar from './components/layout/HeaderNavbar';
import Footer from './components/layout/Footer';
import HomeHero from './components/home/HomeHero';
import TrustBar from './components/home/TrustBar';
import CategoryTiles from './components/home/CategoryTiles';
import StoreSpotlight from './components/home/StoreSpotlight';
import ProductGrid from './components/product/ProductGrid';
import AddProductForm from './components/product/AddProductForm';

export default function App() {
  const [catalog, setCatalog] = useState(INITIAL_CATALOG);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const handleToggleFavorite = (productId) => {
    setFavoriteIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddProduct = (newProduct) => {
    setCatalog((prev) => [newProduct, ...prev]);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between bg-bg-primary text-text-primary">
        <HeaderNavbar
          cartCount={0}
          favoriteCount={favoriteIds.length}
          currentUser={null}
        />

        <main className="flex-1">
          <HomeHero />
          <TrustBar />
          <CategoryTiles />

          {/* Preview Katalog 19 Produk + Form Tambah Motif Baru */}
          <section
            id="rekomendasi-hari-ini"
            className="pt-12 pb-8 border-t border-border-subtle"
          >
            <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] mb-6">
              <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
                PREVIEW PROGRES — FOLDER PRODUCT
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-text-primary mb-6">
                Koleksi Batik Wanita (19 Motif)
              </h2>
              <AddProductForm onAddProduct={handleAddProduct} />
            </div>

            <ProductGrid
              products={catalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>

          <StoreSpotlight />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}