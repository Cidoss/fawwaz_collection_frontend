import { useMemo, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';

// Data & Store
import {
  ADMIN_DEMO_ACCOUNTS,
  loadAdminState,
  saveAdminState,
  resetAdminState,
  allocateSkuStock,
} from './service/adminStore';

// Layout Pelanggan
import HeaderNavbar from './components/layout/HeaderNavbar';
import Footer from './components/layout/Footer';
import LoginPopup from './components/loginPopUp';
import RegisterPopup from './components/RegisterPopUp';

// Halaman Pelanggan
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import CategoryInspirationPage from './pages/CategoryInspirationPage';
import ProductDetailPage from './pages/ProductDetailPage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import OrderSummaryPage from './pages/OrderSummaryPage';
import CheckoutPage from './pages/CheckoutPage';
import CSPage from './pages/CSPage';
import LoginPage from './pages/LoginPage';
import InfoPage from './pages/InfoPage';

// Layout & Halaman Admin
import AdminLayout from './components/admin/adminLayout';
import AdminDashboardPage from './pages/admin/adminDashboardPage';
import AdminStockPage from './pages/admin/adminStockPage';

function StoreLayout({
  cartCount,
  favoriteCount,
  currentUser,
  onRequestLogin,
  children,
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-bg-primary text-text-primary">
      <HeaderNavbar
        cartCount={cartCount}
        favoriteCount={favoriteCount}
        currentUser={currentUser}
        onRequestLogin={onRequestLogin}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // Sumber data admin dan etalase pelanggan
  const [adminState, setAdminState] = useState(() => loadAdminState());

  // State interaksi pelanggan
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [cartLines, setCartLines] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [authModeOverride, setAuthModeOverride] = useState(null);
  const [authDismissed, setAuthDismissed] = useState(false);
  const pendingActionRef = useRef(null);
  const pendingPathRef = useRef(null);

  const requiresLogin =
    location.pathname === '/akun' &&
    (location.state?.from ||
      new URLSearchParams(location.search).get('auth') === 'login');
  const authMode = authDismissed
    ? null
    : authModeOverride || (requiresLogin ? 'login' : null);

  const updateAdminState = (nextState) => {
    if (nextState.dataError) {
      setAdminState(nextState);
      return;
    }
    saveAdminState(nextState);
    setAdminState(nextState);
  };

  // Katalog publik hanya menampilkan varian yang berstatus PUBLISHED
  const publicCatalog = useMemo(
    () => adminState.products.filter((item) => item.status === 'PUBLISHED'),
    [adminState.products]
  );

  const cartCount = useMemo(
    () => cartLines.reduce((sum, item) => sum + item.quantity, 0),
    [cartLines]
  );

  const handleRequestLogin = (nextPath) => {
    if (nextPath) pendingPathRef.current = nextPath;
    setAuthDismissed(false);
    setAuthModeOverride('login');
  };

  const handleRequestRegister = () => {
    setAuthDismissed(false);
    setAuthModeOverride('register');
  };

  const closeAuthentication = () => {
    pendingActionRef.current = null;
    pendingPathRef.current = null;
    setAuthModeOverride(null);
    setAuthDismissed(true);
  };

  const finishAuthentication = (user) => {
    setAuthModeOverride(null);
    setAuthDismissed(true);

    if (user.role === 'OWNER' || user.role === 'ADMIN') {
      pendingActionRef.current = null;
      pendingPathRef.current = null;
      updateAdminState({ ...adminState, sessionUser: user });
      navigate('/admin', { replace: true });
      return;
    }

    setCurrentUser(user);
    const pendingAction = pendingActionRef.current;
    const pendingPath = pendingPathRef.current || location.state?.from;
    pendingActionRef.current = null;
    pendingPathRef.current = null;

    if (pendingAction) {
      pendingAction();
    } else if (pendingPath && !pendingPath.startsWith('/admin')) {
      navigate(pendingPath);
    } else {
      navigate('/akun');
    }
  };

  const finishRegistration = (registeredUser) => {
    const account = { ...registeredUser, role: 'CUSTOMER' };
    setUsers((previous) => [...previous, account]);
    const { password: _password, ...safeUser } = account;
    finishAuthentication(safeUser);
  };

  const handleCustomerLogout = () => {
    setCurrentUser(null);
    setFavoriteIds([]);
    setCartLines([]);
    pendingActionRef.current = null;
    pendingPathRef.current = null;
  };

  // --- Handler Pelanggan ---
  const handleToggleFavorite = (variantId) => {
    const toggleFavorite = () => {
      setFavoriteIds((prev) =>
        prev.includes(variantId)
          ? prev.filter((id) => id !== variantId)
          : [...prev, variantId]
      );
    };

    if (!currentUser) {
      pendingActionRef.current = toggleFavorite;
      handleRequestLogin();
      return;
    }

    toggleFavorite();
  };

  const handleAddToCart = (variantIdOrPayload, sizeArg = 'M', quantityArg = 1) => {
    const payload =
      typeof variantIdOrPayload === 'object'
        ? variantIdOrPayload
        : { variantId: variantIdOrPayload, size: sizeArg, quantity: quantityArg };

    const { variantId, size = 'M', quantity = 1 } = payload;

    const addToCart = () => {
      const product = adminState.products.find((item) => item.id === variantId);
      if (!product) {
        window.alert('Produk tidak ditemukan.');
        return;
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        window.alert('Jumlah pembelian minimal 1.');
        return;
      }

      const quantityInCart = cartLines
        .filter((line) => line.variantId === variantId)
        .reduce((sum, line) => sum + line.quantity, 0);
      const maxStock = product.stock ?? 10;

      if (quantityInCart + quantity > maxStock) {
        window.alert(`Produk ${product.name} hanya tersisa ${Math.max(0, maxStock - quantityInCart)}.`);
        return;
      }

      setCartLines((previous) => {
        const idx = previous.findIndex(
          (line) => line.variantId === variantId && line.size === size
        );
        if (idx > -1) {
          return previous.map((line, index) =>
            index === idx
              ? { ...line, quantity: line.quantity + quantity }
              : line
          );
        }
        return [...previous, { variantId, size, quantity }];
      });
      navigate('/keranjang');
    };

    if (!currentUser) {
      pendingActionRef.current = addToCart;
      handleRequestLogin();
      return;
    }

    addToCart();
  };

  const handleUpdateQuantity = (variantId, size, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveLine(variantId, size);
      return;
    }

    const product = adminState.products.find((item) => item.id === variantId);
    const quantityInOtherSizes = cartLines
      .filter((line) => line.variantId === variantId && line.size !== size)
      .reduce((sum, line) => sum + line.quantity, 0);
    const availableForSize = Math.max(
      0,
      (product?.stock ?? 10) - quantityInOtherSizes
    );

    if (nextQty > availableForSize) {
      window.alert(`Stok yang tersedia untuk produk ini hanya ${availableForSize}.`);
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

  const handleClearCart = () => {
    setCartLines([]);
  };

  // --- Handler Admin ---
  const handleAdminLogout = () => {
    updateAdminState({ ...adminState, sessionUser: null });
    navigate('/akun');
  };

  const handleRestoreAdminData = () => {
    try {
      setAdminState(resetAdminState());
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Data pengelola gagal dipulihkan.';
      setAdminState((previous) => ({ ...previous, dataError: message }));
    }
  };

  const handleAllocateStock = (variantId, allocations) => {
    if (adminState.dataError) {
      throw new Error('Pulihkan data sebelum mengubah stok.');
    }

    const nextState = allocateSkuStock(adminState, {
      variantId,
      allocations,
      actor: adminState.sessionUser,
    });
    updateAdminState(nextState);
  };

  // Helper pembungkus layout toko agar kode Route tetap ringkas
  const withStoreLayout = (element) => (
    <StoreLayout
      cartCount={cartCount}
      favoriteCount={favoriteIds.length}
      currentUser={currentUser}
      onRequestLogin={handleRequestLogin}
    >
      {element}
    </StoreLayout>
  );

  return (
    <>
      <Routes>
        {/* ======================== AREA ADMIN ======================== */}
        <Route
          path="/admin/login"
          element={<Navigate to="/akun?auth=login" replace />}
        />

        <Route
          path="/admin/*"
          element={
            !adminState.sessionUser ? (
              <Navigate
                to="/akun?auth=login"
                state={{ from: location.pathname }}
                replace
              />
            ) : (
              <AdminLayout
                title="Panel Pengelola"
                subtitle="Pantau ringkasan toko dan atur alokasi stok per ukuran."
                currentUser={adminState.sessionUser}
                dataError={adminState.dataError}
                onRestoreData={handleRestoreAdminData}
                onLogout={handleAdminLogout}
              >
                <Routes>
                  <Route
                    index
                    element={
                      <AdminDashboardPage
                        adminState={adminState}
                        customerCount={users.length}
                      />
                    }
                  />
                  <Route
                    path="stok"
                    element={
                      <AdminStockPage
                        adminState={adminState}
                        onAllocateStock={handleAllocateStock}
                      />
                    }
                  />
                  <Route path="*" element={<Navigate to="/admin" replace />} />
                </Routes>
              </AdminLayout>
            )
          }
        />

        {/* ====================== AREA PELANGGAN ====================== */}
        <Route
          path="/"
          element={withStoreLayout(
            <HomePage
              catalog={publicCatalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        />

        {/* Koleksi */}
        <Route
          path="/koleksi/wanita"
          element={withStoreLayout(
            <CatalogPage
              category="wanita"
              catalog={publicCatalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        />
        <Route
          path="/koleksi/pria"
          element={withStoreLayout(<CategoryInspirationPage category="pria" />)}
        />
        <Route
          path="/koleksi/setelan"
          element={withStoreLayout(<CategoryInspirationPage category="setelan" />)}
        />
        <Route
          path="/koleksi/sarimbit"
          element={withStoreLayout(<CategoryInspirationPage category="sarimbit" />)}
        />

        {/* Detail Produk */}
        <Route
          path="/produk/:variantId"
          element={withStoreLayout(
            <ProductDetailPage
              catalog={publicCatalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
            />
          )}
        />
        <Route
          path="/produk/:variantId/zoom"
          element={withStoreLayout(
            <ProductDetailPage
              catalog={publicCatalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              initialZoom
            />
          )}
        />

        {/* Pencarian & Favorit */}
        <Route
          path="/pencarian"
          element={withStoreLayout(
            <SearchPage
              catalog={publicCatalog}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        />
        <Route
          path="/favorit"
          element={
            currentUser ? (
              withStoreLayout(
                <FavoritesPage
                  catalog={publicCatalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              )
            ) : (
              <Navigate
                to="/akun"
                state={{ from: location.pathname }}
                replace
              />
            )
          }
        />

        {/* Keranjang, Ringkasan & Checkout */}
        <Route
          path="/keranjang"
          element={
            currentUser ? (
              withStoreLayout(
                <CartPage
                  catalog={publicCatalog}
                  cartLines={cartLines}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveLine={handleRemoveLine}
                />
              )
            ) : (
              <Navigate
                to="/akun"
                state={{ from: location.pathname }}
                replace
              />
            )
          }
        />
        <Route
          path="/ringkasan"
          element={
            currentUser ? (
              withStoreLayout(
                <OrderSummaryPage catalog={publicCatalog} cartLines={cartLines} />
              )
            ) : (
              <Navigate
                to="/akun"
                state={{ from: location.pathname }}
                replace
              />
            )
          }
        />
        <Route
          path="/checkout"
          element={
            currentUser ? (
              withStoreLayout(
                <CheckoutPage
                  catalog={publicCatalog}
                  cartLines={cartLines}
                  currentUser={currentUser}
                  onClearCart={handleClearCart}
                />
              )
            ) : (
              <Navigate
                to="/akun"
                state={{ from: location.pathname }}
                replace
              />
            )
          }
        />

        {/* CS, Konsultasi & Akun */}
        <Route
          path="/cs"
          element={withStoreLayout(
            <CSPage
              catalog={publicCatalog}
              cartLines={cartLines}
              currentUser={currentUser}
            />
          )}
        />
        <Route path="/konsultasi" element={<Navigate to="/cs" replace />} />
        <Route
          path="/akun"
          element={
            adminState.sessionUser ? (
              <Navigate to="/admin" replace />
            ) : (
              withStoreLayout(
                <LoginPage
                  currentUser={currentUser}
                  onLogout={handleCustomerLogout}
                  onOpenLogin={() => handleRequestLogin()}
                  onOpenRegister={handleRequestRegister}
                />
              )
            )
          }
        />

        {/* Halaman Informasi & Fallback */}
        <Route path="/bantuan" element={withStoreLayout(<InfoPage mode="bantuan" />)} />
        <Route
          path="/informasi"
          element={withStoreLayout(<InfoPage mode="legal" />)}
        />
        <Route path="/menu" element={withStoreLayout(<InfoPage mode="menu" />)} />
        <Route path="*" element={withStoreLayout(<InfoPage mode="menu" />)} />
      </Routes>

      <LoginPopup
        isOpen={authMode === 'login'}
        onClose={closeAuthentication}
        onSwitchToRegister={handleRequestRegister}
        users={[...users, ...ADMIN_DEMO_ACCOUNTS]}
        onLoginSuccess={finishAuthentication}
      />
      <RegisterPopup
        isOpen={authMode === 'register'}
        onClose={closeAuthentication}
        onSwitchToLogin={() => handleRequestLogin()}
        users={[...users, ...ADMIN_DEMO_ACCOUNTS]}
        onRegisterSuccess={finishRegistration}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}