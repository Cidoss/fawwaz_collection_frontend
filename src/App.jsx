import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  SESSION_EXPIRED_EVENT,
  addCartItem,
  addFavorite,
  clearToken,
  fetchCart,
  fetchFavorites,
  fetchMe,
  fetchProducts,
  getToken,
  login as loginRequest,
  register as registerRequest,
  removeCartItem,
  removeFavorite,
  saveToken,
  updateCartItem,
} from './service/api';
import { PageLoading } from './components/PageAsyncState';
import { getAddableQuantity, getSizeStock } from './utils/stock';

// Layout Pelanggan
import HeaderNavbar from './components/layout/HeaderNavbar';
import Footer from './components/layout/Footer';
import LoginPopup from './components/loginPopUp';
import RegisterPopup from './components/RegisterPopUp';

// Halaman Pelanggan (selain beranda, file halaman baru diunduh saat dibuka)
import HomePage from './pages/HomePage';
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const CategoryInspirationPage = lazy(() => import('./pages/CategoryInspirationPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const OrderSummaryPage = lazy(() => import('./pages/OrderSummaryPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const CSPage = lazy(() => import('./pages/CSPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const InfoPage = lazy(() => import('./pages/InfoPage'));

// Layout & Halaman Admin
const AdminLayout = lazy(() => import('./components/admin/adminLayout'));
const AdminDashboardPage = lazy(() => import('./pages/admin/adminDashboardPage'));
const AdminStockPage = lazy(() => import('./pages/admin/adminStockPage'));
const AdminProductsPage = lazy(() => import('./pages/admin/adminProductsPage'));
const AdminOrdersPage = lazy(() => import('./pages/admin/adminOrdersPage'));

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
      <main className="flex-1">
        <Suspense fallback={<PageLoading />}>{children}</Suspense>
      </main>
      <Footer />
    </div>
  );
}

const isStaffRole = (role) => role === 'OWNER' || role === 'ADMIN';

/** ubah respons keranjang dari backend ke bentuk cartLines */
const toCartLines = (cart) =>
  cart.items.map(({ variantId, size, quantity }) => ({ variantId, size, quantity }));

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // user yang lagi login, authReady = cek token awal udah selesai
  const [authUser, setAuthUser] = useState(null);
  const [authReady, setAuthReady] = useState(() => !getToken());
  // true setelah admin klik Keluar, biar gak muncul popup login
  const [adminLoggedOut, setAdminLoggedOut] = useState(false);

  const currentUser = authUser && !isStaffRole(authUser.role) ? authUser : null;
  const adminUser = authUser && isStaffRole(authUser.role) ? authUser : null;

  // katalog dari backend (cuma PUBLISHED)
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

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [cartLines, setCartLines] = useState([]);
  const [authModeOverride, setAuthModeOverride] = useState(null);
  const [authDismissed, setAuthDismissed] = useState(false);
  const pendingActionRef = useRef(null);
  const pendingPathRef = useRef(null);

  // kalau ada token tersimpan, ambil profilnya
  useEffect(() => {
    if (!getToken()) return;
    fetchMe()
      .then((user) => setAuthUser(user))
      .catch(() => clearToken())
      .finally(() => setAuthReady(true));
  }, []);

  // muat keranjang & favorit tiap pelanggan login
  const customerId = currentUser?.id;
  useEffect(() => {
    if (!customerId) return;
    fetchCart()
      .then((cart) => setCartLines(toCartLines(cart)))
      .catch(() => {});
    fetchFavorites()
      .then((favorites) => setFavoriteIds(favorites.favoriteIds))
      .catch(() => {});
  }, [customerId]);

  const resetSession = useCallback(() => {
    clearToken();
    setAuthUser(null);
    setCartLines([]);
    setFavoriteIds([]);
    pendingActionRef.current = null;
    pendingPathRef.current = null;
  }, []);

  // token ditolak backend, logout lalu login ulang
  useEffect(() => {
    const handleExpired = () => {
      resetSession();
      setAuthDismissed(false);
      setAuthModeOverride('login');
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, [resetSession]);

  const requiresLogin =
    location.pathname === '/akun' &&
    (location.state?.from ||
      new URLSearchParams(location.search).get('auth') === 'login');
  const authMode = authDismissed
    ? null
    : authModeOverride || (requiresLogin ? 'login' : null);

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

  /** simpan token lalu arahkan sesuai role */
  const finishAuthentication = ({ accessToken, user }) => {
    saveToken(accessToken);
    setAuthUser(user);
    setAuthModeOverride(null);
    setAuthDismissed(true);

    if (isStaffRole(user.role)) {
      pendingActionRef.current = null;
      pendingPathRef.current = null;
      setAdminLoggedOut(false);
      navigate('/admin', { replace: true });
      return;
    }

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

  const handleLogin = async (username, password) => {
    finishAuthentication(await loginRequest(username, password));
  };

  const handleRegister = async (payload) => {
    finishAuthentication(await registerRequest(payload));
  };

  const handleCustomerLogout = () => {
    resetSession();
  };

  // --- Handler Pelanggan ---
  const handleToggleFavorite = (variantId) => {
    const toggleFavorite = async () => {
      try {
        const isFavorite = favoriteIds.includes(variantId);
        const result = isFavorite
          ? await removeFavorite(variantId)
          : await addFavorite(variantId);
        setFavoriteIds(result.favoriteIds);
      } catch (error) {
        window.alert(error.message);
      }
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

    const addToCart = async () => {
      // pakai data dari halaman detail, kalau gak ada ambil dari katalog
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

      // cek cepat di browser, backend tetap cek ulang stok
      const addable = getAddableQuantity(product, size, cartLines);
      if (quantity > addable) {
        window.alert(
          addable === 0
            ? `Stok ${product.name} ukuran ${size} sudah habis atau sudah semua di keranjang.`
            : `Stok ${product.name} ukuran ${size} hanya bisa ditambah ${addable} lagi.`
        );
        return;
      }

      try {
        const cart = await addCartItem(variantId, size, quantity);
        setCartLines(toCartLines(cart));
        navigate('/keranjang');
      } catch (error) {
        window.alert(error.message);
      }
    };

    if (!currentUser) {
      pendingActionRef.current = addToCart;
      handleRequestLogin();
      return;
    }

    addToCart();
  };

  const handleUpdateQuantity = async (variantId, size, nextQty) => {
    if (nextQty > 0) {
      const product = publicCatalog.find((item) => item.id === variantId);
      const availableForSize = getSizeStock(product, size);
      if (nextQty > availableForSize) {
        window.alert(
          `Stok ukuran ${size} yang tersedia untuk produk ini hanya ${availableForSize}.`
        );
        return;
      }
    }

    try {
      // nextQty 0 = hapus
      const cart = await updateCartItem(variantId, size, Math.max(0, nextQty));
      setCartLines(toCartLines(cart));
    } catch (error) {
      window.alert(error.message);
    }
  };

  const handleRemoveLine = async (variantId, size) => {
    try {
      const cart = await removeCartItem(variantId, size);
      setCartLines(toCartLines(cart));
    } catch (error) {
      window.alert(error.message);
    }
  };

  // backend udah hapus barangnya dari keranjang
  const handleOrderCreated = () => {
    fetchCart()
      .then((cart) => setCartLines(toCartLines(cart)))
      .catch(() => setCartLines([]));
    reloadCatalog();
  };

  // --- Handler Admin ---
  const handleAdminLogout = () => {
    // tandai logout biar /admin ngarahin ke /akun, bukan buka popup login
    setAdminLoggedOut(true);
    resetSession();
    navigate('/akun', { replace: true });
  };

  // tunggu cek token selesai dulu
  const requireCustomer = (element) => {
    if (!authReady) return withStoreLayout(<PageLoading message="Memeriksa sesi..." />);
    return currentUser ? (
      withStoreLayout(element)
    ) : (
      <Navigate to="/akun" state={{ from: location.pathname }} replace />
    );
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
            !authReady ? (
              <PageLoading message="Memeriksa sesi..." />
            ) : !adminUser ? (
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
              <Suspense fallback={<PageLoading message="Memuat panel..." />}>
                <AdminLayout
                  title="Panel Pengelola"
                  subtitle="Kelola produk, stok per ukuran, dan pesanan toko."
                  currentUser={adminUser}
                  onLogout={handleAdminLogout}
                >
                  <Suspense fallback={<PageLoading />}>
                    <Routes>
                      <Route
                        index
                        element={<AdminDashboardPage />}
                      />
                      <Route
                        path="produk"
                        element={
                          <AdminProductsPage
                            currentUser={adminUser}
                            onCatalogChanged={reloadCatalog}
                          />
                        }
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
                  </Suspense>
                </AdminLayout>
              </Suspense>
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
              isLoggedIn={Boolean(authUser)}
              onRequestLogin={() => handleRequestLogin()}
              onAddToCart={handleAddToCart}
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
          element={requireCustomer(
              <FavoritesPage
                  catalog={publicCatalog}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
            )}
        />

        {/* Keranjang, Ringkasan & Checkout */}
        <Route
          path="/keranjang"
          element={requireCustomer(
              <CartPage
                  catalog={publicCatalog}
                  cartLines={cartLines}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveLine={handleRemoveLine}
                />
            )}
        />
        <Route
          path="/ringkasan"
          element={requireCustomer(
              <OrderSummaryPage catalog={publicCatalog} cartLines={cartLines} />
            )}
        />
        <Route
          path="/checkout"
          element={requireCustomer(
              <CheckoutPage
                  catalog={publicCatalog}
                  cartLines={cartLines}
                  currentUser={currentUser}
                  onOrderCreated={handleOrderCreated}
                />
            )}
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
                  onOrderCancelled={reloadCatalog}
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
        onLogin={handleLogin}
      />
      <RegisterPopup
        isOpen={authMode === 'register'}
        onClose={closeAuthentication}
        onSwitchToLogin={() => handleRequestLogin()}
        onRegister={handleRegister}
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