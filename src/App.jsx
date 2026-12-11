import { useCallback, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { INITIAL_CATALOG } from './data/Catalog';

// Layout & Pop-up Components
import HeaderNavbar from './components/layout/HeaderNavbar';
import Footer from './components/layout/Footer';
import LoginPopup from './components/loginPopUp';
import RegisterPopup from './components/RegisterPopUp';

// Pages
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CSPage from './pages/CSPage';
import LoginPage from './pages/LoginPage';
import OrderSummaryPage from './pages/OrderSummaryPage';
import InfoPage from './pages/InfoPage';

function AppContent() {
  const navigate = useNavigate();

  // State Katalog (stok default = 10 per produk)
  const [catalog, setCatalog] = useState(() =>
    INITIAL_CATALOG.map((item) => ({
      ...item,
      stock: item.stock ?? 10,
    }))
  );

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [cartLines, setCartLines] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState(null);
  const pendingActionRef = useRef(null);

  const openLogin = useCallback(() => setAuthMode('login'), []);
  const openRegister = useCallback(() => setAuthMode('register'), []);

  const finishAuthentication = useCallback((user) => {
    setCurrentUser(user);
    setAuthMode(null);
    const pendingAction = pendingActionRef.current;
    pendingActionRef.current = null;
    pendingAction?.();
  }, []);

  const closeAuthentication = () => {
    pendingActionRef.current = null;
    setAuthMode(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setFavoriteIds([]);
    setCartLines([]);
    pendingActionRef.current = null;
  };

  const cartCount = useMemo(
    () => cartLines.reduce((total, line) => total + line.quantity, 0),
    [cartLines]
  );

  const enrichedCartItems = useMemo(
    () =>
      cartLines
        .map((line) => {
          const product = catalog.find((item) => item.id === line.variantId);
          if (!product) return null;
          return {
            product,
            size: line.size,
            quantity: line.quantity,
          };
        })
        .filter(Boolean),
    [cartLines, catalog]
  );

  const subtotalEstimate = useMemo(
    () =>
      enrichedCartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [enrichedCartItems]
  );

  const handleAddProduct = (newProduct) => {
    setCatalog((prev) => [{ ...newProduct, stock: newProduct.stock ?? 10 }, ...prev]);
  };

  const handleToggleFavorite = (variantId) => {
    const toggleFavorite = () =>
      setFavoriteIds((prev) =>
        prev.includes(variantId)
          ? prev.filter((id) => id !== variantId)
          : [...prev, variantId]
      );

    if (!currentUser) {
      pendingActionRef.current = toggleFavorite;
      openLogin();
      return;
    }

    toggleFavorite();
  };

  const applyAddToCart = (variantId, size = 'M', quantity = 1) => {
    const product = catalog.find((item) => item.id === variantId);
    const maxStock = product?.stock ?? 10;

    const existingTotalForProduct = cartLines
      .filter((line) => line.variantId === variantId)
      .reduce((sum, line) => sum + line.quantity, 0);

    const remainingStock = Math.max(0, maxStock - existingTotalForProduct);

    if (quantity > remainingStock) {
      alert(`Produk ${product?.name || 'ini'} hanya tersisa ${remainingStock}`);
      return false;
    }

    setCartLines((prev) => {
      const idx = prev.findIndex(
        (line) => line.variantId === variantId && line.size === size
      );
      if (idx === -1) return [...prev, { variantId, size, quantity }];

      return prev.map((line, index) =>
        index === idx
          ? { ...line, quantity: line.quantity + quantity }
          : line
      );
    });

    return true;
  };

  const handleAddToCart = (variantIdOrPayload, sizeArg = 'M', quantityArg = 1) => {
    const payload =
      typeof variantIdOrPayload === 'object'
        ? variantIdOrPayload
        : { variantId: variantIdOrPayload, size: sizeArg, quantity: quantityArg };

    const { variantId, size = 'M', quantity = 1 } = payload;
    const addToCart = () => {
      if (!Number.isInteger(quantity) || quantity < 1) {
        alert('Jumlah pembelian minimal 1');
        return;
      }

      const ok = applyAddToCart(variantId, size, quantity);
      if (ok) {
        navigate('/keranjang');
      }
    };

    if (!currentUser) {
      pendingActionRef.current = addToCart;
      openLogin();
      return;
    }

    addToCart();
  };

  const handleUpdateQuantity = (variantId, size, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveLine(variantId, size);
      return;
    }

    const product = catalog.find((item) => item.id === variantId);
    const maxStock = product?.stock ?? 10;

    const otherSizesTotal = cartLines
      .filter((line) => line.variantId === variantId && line.size !== size)
      .reduce((sum, line) => sum + line.quantity, 0);

    const allowedForThisSize = Math.max(0, maxStock - otherSizesTotal);
    if (nextQty > allowedForThisSize) {
      alert(`Produk ${product?.name || 'ini'} hanya tersisa ${allowedForThisSize}`);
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
      prev.filter(
        (line) => !(line.variantId === variantId && line.size === size)
      )
    );
  };

  const accountPage = (
    <LoginPage
      currentUser={currentUser}
      onLogout={handleLogout}
      onOpenLogin={openLogin}
      onOpenRegister={openRegister}
    />
  );

  return (
    <div className="min-h-screen flex flex-col justify-between bg-bg-primary text-text-primary">
      <HeaderNavbar
        cartCount={cartCount}
        favoriteCount={favoriteIds.length}
        currentUser={currentUser}
        onRequestLogin={openLogin}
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
                onAddProduct={handleAddProduct}
                currentUser={currentUser}
                onRequestLogin={openLogin}
              />
            }
          />
          <Route
            path="/koleksi/pria"
            element={<CatalogPage category="pria" catalog={catalog} />}
          />
          <Route
            path="/koleksi/setelan"
            element={<CatalogPage category="setelan" catalog={catalog} />}
          />
          <Route
            path="/koleksi/sarimbit"
            element={<CatalogPage category="sarimbit" catalog={catalog} />}
          />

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
              currentUser
                ? (
                  <FavoritesPage
                    catalog={catalog}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={handleToggleFavorite}
                  />
                )
                : accountPage
            }
          />

          <Route
            path="/keranjang"
            element={
              currentUser
                ? (
                  <CartPage
                    catalog={catalog}
                    cartLines={cartLines}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveLine={handleRemoveLine}
                  />
                )
                : accountPage
            }
          />

          <Route
            path="/ringkasan"
            element={
              currentUser
                ? (
                  <OrderSummaryPage
                    catalog={catalog}
                    cartLines={cartLines}
                  />
                )
                : accountPage
            }
          />

          <Route
            path="/checkout"
            element={
              currentUser
                ? (
                  <CheckoutPage
                    catalog={catalog}
                    cartLines={cartLines}
                    currentUser={currentUser}
                  />
                )
                : accountPage
            }
          />

          <Route
            path="/cs"
            element={
              <CSPage
                catalog={catalog}
                cartLines={cartLines}
                cartItems={enrichedCartItems}
                totalEstimate={subtotalEstimate}
                currentUser={currentUser}
              />
            }
          />
          <Route path="/konsultasi" element={<Navigate to="/cs" replace />} />

          <Route
            path="/akun"
            element={accountPage}
          />

          <Route path="/bantuan" element={<InfoPage mode="bantuan" />} />
          <Route path="/menu" element={<InfoPage mode="menu" />} />
          <Route path="/informasi" element={<InfoPage mode="bantuan" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <LoginPopup
        isOpen={authMode === 'login'}
        onClose={closeAuthentication}
        onSwitchToRegister={openRegister}
        users={users}
        onLoginSuccess={finishAuthentication}
      />
      <RegisterPopup
        isOpen={authMode === 'register'}
        onClose={closeAuthentication}
        onSwitchToLogin={openLogin}
        users={users}
        onRegisterSuccess={(user) => {
          setUsers((previousUsers) => [...previousUsers, user]);
          const { password: _password, ...safeUser } = user;
          finishAuthentication(safeUser);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}