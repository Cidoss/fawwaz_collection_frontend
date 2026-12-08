import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { INITIAL_CATALOG } from './data/Catalog';
import HeaderNavbar from './component/layout/HeaderNavbar';
import Footer from './component/layout/Footer';
import RecommendationsSection from './component/RecomendationSection';
import MotifZoom from './component/MotifZoom';
import FavoritesList from './component/FavoriteList';
import CartList from './component/CartList';
import CartSummary from './component/CartSummary';
import ConsultationPanel from './component/ConsultationPanel';
import InfoPageLayout from './component/InfoPageLayout';

function ZoomRoute({ catalog }) {
  const { variantId } = useParams();
  const product = catalog.find((p) => p.id === variantId) || catalog[0];
  return <MotifZoom product={product} />;
}

export default function App() {
  const [catalog] = useState(INITIAL_CATALOG);
  const [favoriteIds, setFavoriteIds] = useState([
    INITIAL_CATALOG[0].id,
    INITIAL_CATALOG[7].id,
  ]);
  const [cartLines, setCartLines] = useState([
    { variantId: INITIAL_CATALOG[7].id, size: 'M', quantity: 1 },
  ]);

  const handleToggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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

  const handleRemoveItem = (variantId, size) => {
    setCartLines((prev) =>
      prev.filter((line) => !(line.variantId === variantId && line.size === size))
    );
  };

  const cartCount = useMemo(
    () => cartLines.reduce((sum, item) => sum + item.quantity, 0),
    [cartLines]
  );

  const enrichedCartItems = useMemo(
    () =>
      cartLines
        .map((line) => ({
          ...line,
          product: catalog.find((p) => p.id === line.variantId),
        }))
        .filter((item) => Boolean(item.product)),
    [cartLines, catalog]
  );

  const totalEstimate = useMemo(
    () =>
      enrichedCartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [enrichedCartItems]
  );

  const favoriteItems = useMemo(
    () => catalog.filter((item) => favoriteIds.includes(item.id)),
    [catalog, favoriteIds]
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col justify-between bg-bg-primary text-text-primary">
        <HeaderNavbar cartCount={cartCount} favoriteCount={favoriteIds.length} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <div className="space-y-8 py-6">
                  <RecommendationsSection
                    products={catalog.filter((p) => p.isRecommended)}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={handleToggleFavorite}
                  />
                  <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] grid grid-cols-1 lg:grid-cols-2 gap-8 pb-10">
                    <CartList
                      cartItems={enrichedCartItems}
                      onUpdateQuantity={handleUpdateQuantity}
                      onRemoveItem={handleRemoveItem}
                      totalEstimate={totalEstimate}
                    />
                    <CartSummary
                      cartItems={enrichedCartItems}
                      totalEstimate={totalEstimate}
                    />
                  </div>
                </div>
              }
            />

            <Route path="/produk/:variantId/zoom" element={<ZoomRoute catalog={catalog} />} />

            <Route
              path="/favorit"
              element={
                <InfoPageLayout
                  title="Pilihan yang Anda simpan"
                  subtitle="Bandingkan motif favorit sebelum berkonsultasi dengan toko."
                  primaryCta={{ label: 'Konsultasi ke Toko', to: '/konsultasi' }}
                >
                  <FavoritesList
                    items={favoriteItems}
                    onRemoveFavorite={handleToggleFavorite}
                  />
                </InfoPageLayout>
              }
            />

            <Route
              path="/keranjang"
              element={
                <InfoPageLayout
                  title="Keranjang belanja"
                  subtitle="Atur ukuran dan jumlah unit sebelum konfirmasi ke toko."
                >
                  <CartList
                    cartItems={enrichedCartItems}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    totalEstimate={totalEstimate}
                  />
                </InfoPageLayout>
              }
            />

            <Route
              path="/ringkasan"
              element={
                <InfoPageLayout
                  title="Tinjau pilihan Anda"
                  subtitle="Ringkasan item untuk dikonsultasikan via WhatsApp."
                >
                  <CartSummary
                    cartItems={enrichedCartItems}
                    totalEstimate={totalEstimate}
                  />
                </InfoPageLayout>
              }
            />

            <Route
              path="/konsultasi"
              element={
                <InfoPageLayout
                  title="Mari temukan batik Anda"
                  subtitle="Konsultasi stok, harga ecer, grosir, dan seragam bersama admin toko."
                >
                  <ConsultationPanel
                    cartItems={enrichedCartItems}
                    totalEstimate={totalEstimate}
                  />
                </InfoPageLayout>
              }
            />

            <Route
              path="*"
              element={
                <InfoPageLayout
                  title="Panduan Belanja"
                  subtitle="Informasi ukuran, pengiriman, perawatan, dan pembayaran."
                  cards={[
                    {
                      heading: 'Ukuran & Pengiriman',
                      body: 'Pilihan ukuran S–XXL tersedia untuk dikonsultasikan. Pengiriman via JNE dan J&T Express.',
                    },
                    {
                      heading: 'Pembayaran',
                      body: 'Mendukung QRIS serta transfer BCA, Mandiri, dan BRI setelah stok dikonfirmasi.',
                    },
                  ]}
                  primaryCta={{ label: 'Kembali ke Beranda', to: '/' }}
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}