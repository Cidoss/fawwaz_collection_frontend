import { useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { INITIAL_CATALOG } from './data/Catalog';
import HeaderNavbar from './component/layout/HeaderNavbar';
import Footer from './component/layout/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CSPage from './pages/CSPage';
import LoginPage from './pages/LoginPage';
import InfoPage from './pages/InfoPage';

export default function App() {
  const [catalog] = useState(INITIAL_CATALOG);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [cartLines, setCartLines] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const cartCount = useMemo(
    () => cartLines.reduce((sum, item) => sum + item.quantity, 0),
    [cartLines]
  );

  const handleToggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = ({ variantId, size = 'M', quantity = 1 }) => {
    setCartLines((prev) => {
      const idx = prev.findIndex(
        (line) => line.variantId === variantId && line.size === size
      );
      if (idx > -1) {
        return prev.map((line, i) =>
          i === idx ? { ...line, quantity: line.quantity + quantity } : line
        );
      }
      return [...prev, { variantId, size, quantity }];
    });
  };

  const handleUpdateQuantity = (variantId, size, nextQty) => {
    if (nextQty <= 0) {
      setCartLines((prev) =>
        prev.filter((line) => !(line.variantId === variantId && line.size === size))
      );
      return;
    }
    setCartLines((prev) =>
      prev.map((line) =>
        line.variantId === variantId && line.size === size
          ? { ...line, quantity: nextQty }
          : line
      )
    );
  };

  const handleRemoveLine = (variantId, size) => {
    setCartLines((prev) =>
      prev.filter((line) => !(line.variantId === variantId && line.size === size))
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between bg-bg-primary text-text-primary">
        <HeaderNavbar
          cartCount={cartCount}
          favoriteCount={favoriteIds.length}
          currentUser={currentUser}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  catalog={catalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/koleksi/wanita"
              element={
                <CatalogPage
                  category="wanita"
                  catalog={catalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route path="/koleksi/pria" element={<CatalogPage category="pria" />} />
            <Route path="/koleksi/setelan" element={<CatalogPage category="setelan" />} />
            <Route path="/koleksi/sarimbit" element={<CatalogPage category="sarimbit" />} />
            <Route
              path="/produk/:variantId"
              element={
                <ProductDetailPage
                  catalog={catalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/pencarian"
              element={
                <SearchPage
                  catalog={catalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/favorit"
              element={
                <FavoritesPage
                  catalog={catalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/keranjang"
              element={
                <CartPage
                  catalog={catalog}
                  cartLines={cartLines}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveLine={handleRemoveLine}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CheckoutPage
                  catalog={catalog}
                  cartLines={cartLines}
                  currentUser={currentUser}
                />
              }
            />
            <Route
              path="/cs"
              element={
                <CSPage
                  catalog={catalog}
                  cartLines={cartLines}
                  currentUser={currentUser}
                />
              }
            />
            <Route
              path="/akun"
              element={
                <LoginPage
                  currentUser={currentUser}
                  onLogin={setCurrentUser}
                  onLogout={() => setCurrentUser(null)}
                />
              }
            />
            <Route path="/bantuan" element={<InfoPage mode="bantuan" />} />
            <Route path="/menu" element={<InfoPage mode="menu" />} />
            <Route path="*" element={<InfoPage mode="menu" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}