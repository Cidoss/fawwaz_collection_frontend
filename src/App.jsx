import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';

// Data & Store
import { ADMIN_DEMO_ACCOUNTS, loadAdminSession, saveAdminSession } from './service/adminStore';
import { fetchProducts } from './service/api';
import { getAddableQuantity, getSizeStock } from './utils/stock';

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
import AdminProductsPage from './pages/admin/adminProductsPage';
import AdminOrdersPage from './pages/admin/adminOrdersPage';

function StoreLayout({
  cartCount,
  favoriteCount,
  currentUser,
  onRequestLogin,
  catalogError,
  onRetryCatalog,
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
      {catalogError && (
        <div role="alert" className="bg-red-50 border-b border-red-200">
          <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-red-800">
            <span>{catalogError}</span>
            <button
              type="button"
              onClick={onRetryCatalog}
              className="self-start sm:self-auto h-9 px-4 rounded-full border border-red-300 font-medium hover:bg-red-100"
            >
              Muat ulang data toko
            </button>
          </div>
        </div>
      )}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // Sesi pengelola (simulasi login, JWT menyusul di Tugas 11)
  const [adminUser, setAdminUser] = useState(() => loadAdminSession());
  // true setelah admin menekan Keluar, agar tidak dialihkan ke popup login
  const [adminLoggedOut, setAdminLoggedOut] = useState(false);

  // Katalog publik diambil dari backend (hanya produk PUBLISHED)
  const [publicCatalog, setPublicCatalog] = useState([]);
  const [catalogError, setCatalogError] = useState('');

  const reloadCatalog = useCallback(async () => {
    try {
      const products = await fetchProducts();
      setPublicCatalog(products);
      setCatalogError('');
    } catch (error) {
      setCatalogError(error.message || 'Data toko gagal dimuat.');
    }
  }, []);

  useEffect(() => {
    reloadCatalog();
  }, [reloadCatalog]);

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

  const updateAdminUser = (user) => {
    saveAdminSession(user);
    setAdminUser(user);
  };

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
      setAdminLoggedOut(false);
      updateAdminUser(user);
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
      // Data produk terbaru dari halaman detail, atau dari katalog yang sudah dimuat
      const product =
        payload.product ?? publicCatalog.find((item) => item.id === variantId);
      if (!product) {
        window.alert('Produk tidak ditemukan.');
        return;
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        window.alert('Jumlah pembelian minimal 1.');
        return;
      }

      // Stok dihitung per ukuran, sama dengan aturan di backend
      const addable = getAddableQuantity(product, size, cartLines);
      if (quantity > addable) {
        window.alert(
          addable === 0
            ? `Stok ${product.name} ukuran ${size} sudah habis atau sudah semua di keranjang.`
            : `Stok ${product.name} ukuran ${size} hanya bisa ditambah ${addable} lagi.`
        );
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

    const product = publicCatalog.find((item) => item.id === variantId);
    const availableForSize = getSizeStock(product, size);

    if (nextQty > availableForSize) {
      window.alert(`Stok ukuran ${size} yang tersedia untuk produk ini hanya ${availableForSize}.`);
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

  // Pesanan berhasil disimpan: kosongkan keranjang & muat ulang stok etalase
  const handleOrderCreated = () => {
    setCartLines([]);
    reloadCatalog();
  };

  // --- Handler Admin ---
  const handleAdminLogout = () => {
    // Navigasi React Router berjalan sebagai transition (prioritas rendah), jadi
    // penjaga rute /admin bisa ter-render duluan setelah sesi dihapus. Penanda ini
    // membuat penjaga mengarahkan ke /akun biasa, bukan membuka popup login.
    setAdminLoggedOut(true);
    updateAdminUser(null);
    navigate('/akun', { replace: true });
  };

  // Helper pembungkus layout toko agar kode Route tetap ringkas
  const withStoreLayout = (element) => (
    <StoreLayout
      cartCount={cartCount}
      favoriteCount={favoriteIds.length}
      currentUser={currentUser}
      onRequestLogin={handleRequestLogin}
      catalogError={catalogError}
      onRetryCatalog={reloadCatalog}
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
            !adminUser ? (
              adminLoggedOut ? (
                <Navigate to="/akun" replace />
              ) : (
                <Navigate
                  to="/akun?auth=login"
                  state={{ from: location.pathname }}
                  replace
                />
              )
            ) : (
              <AdminLayout
                title="Panel Pengelola"
                subtitle="Kelola produk, stok per ukuran, dan pesanan toko."
                currentUser={adminUser}
                onLogout={handleAdminLogout}
              >
                <Routes>
                  <Route
                    index
                    element={<AdminDashboardPage customerCount={users.length} />}
                  />
                  <Route
                    path="produk"
                    element={<AdminProductsPage onCatalogChanged={reloadCatalog} />}
                  />
                  <Route
                    path="stok"
                    element={<AdminStockPage onCatalogChanged={reloadCatalog} />}
                  />
                  <Route
                    path="pesanan"
                    element={<AdminOrdersPage onCatalogChanged={reloadCatalog} />}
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
                  onOrderCreated={handleOrderCreated}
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
            adminUser ? (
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