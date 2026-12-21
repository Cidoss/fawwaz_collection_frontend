import { useCallback, useEffect, useState } from 'react';
import { Link, useMatch, useNavigate, useParams } from 'react-router-dom';
import { Heart, Maximize2, ChevronDown } from 'lucide-react';
import { formatRupiah } from '../data/Catalog';
import { fetchProductDetail } from '../service/api';
import { PageError, PageLoading } from '../components/PageAsyncState';
import ProductPurchaseForm from '../components/product/ProductPurchaseForm';
import RecomendationSection from '../components/RecomendationSection';
import MotifZoom from '../components/MotifZoom';

export default function ProductDetailPage({
  favoriteIds = [],
  onToggleFavorite = () => {},
  onAddToCart = () => {},
}) {
  const { variantId } = useParams();
  const isZoomRoute = Boolean(useMatch('/produk/:variantId/zoom'));
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedImage, setSelectedImage] = useState('');
  const [detailOpen, setDetailOpen] = useState(true);

  const loadDetail = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const { product: foundProduct, related } = await fetchProductDetail(variantId);
      setProduct(foundProduct);
      setRelatedProducts(related);
      setSelectedImage(foundProduct?.image || '');
    } catch (err) {
      setError(err.message || 'Gagal memuat detail produk.');
    } finally {
      setIsLoading(false);
    }
  }, [variantId]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  if (isLoading) {
    return <PageLoading message="Memuat Detail Motif Batik..." />;
  }

  if (error) {
    return (
      <PageError
        title="Gagal Memuat Detail Produk"
        error={error}
        onRetry={loadDetail}
      />
    );
  }

  if (!product) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16 text-center space-y-4">
        <h1 className="font-display text-3xl text-text-primary">Produk tidak ditemukan</h1>
        <Link
          to="/koleksi/wanita"
          className="h-11 px-6 rounded-full bg-brand-primary text-white text-xs font-medium inline-flex items-center justify-center"
        >
          Kembali ke Koleksi Wanita
        </Link>
      </div>
    );
  }

  const isFav = favoriteIds.includes(product.id);
  const galleryImages = [product.image, product.modelImage].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx
  );

  return (
    <>
      <div
        hidden={isZoomRoute}
        className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-16"
      >
      <nav className="text-xs text-text-secondary flex items-center gap-2">
        <Link to="/" className="hover:text-text-primary">
          Beranda
        </Link>
        <span>/</span>
        <Link to="/koleksi/wanita" className="hover:text-text-primary">
          Koleksi Wanita
        </Link>
        <span>/</span>
        <span className="text-text-primary truncate">{product.motifSubtitle}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Galeri Foto Produk */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] max-h-[640px] w-full rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle">
            <img
              src={selectedImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => navigate(`/produk/${product.id}/zoom`)}
              className="absolute bottom-4 right-4 h-10 px-4 rounded-full bg-bg-primary/90 border border-border-subtle text-xs font-medium text-text-primary inline-flex items-center gap-2 hover:border-brand-primary"
            >
              <Maximize2 className="w-3.5 h-3.5 text-brand-primary" />
              <span>Perbesar Motif</span>
            </button>
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border ${
                    selectedImage === img
                      ? 'border-brand-primary ring-2 ring-brand-primary/20'
                      : 'border-border-subtle'
                  }`}
                >
                  <img
                    src={img}
                    loading="lazy"
                    decoding="async"
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Informasi Produk & Form Pembelian */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-border-subtle pb-5">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
              {product.materialMeta}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl leading-snug text-text-primary">
              {product.name}
            </h1>
            <p className="text-xl font-semibold text-text-primary pt-1">
              {formatRupiah(product.price)}
            </p>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">{product.description}</p>

          {/* key biar form reset pas pindah produk */}
          <ProductPurchaseForm key={product.id} product={product} onAddToCart={onAddToCart} />

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              className="h-12 px-6 rounded-full border border-border-subtle bg-bg-surface text-xs font-medium text-text-primary inline-flex items-center gap-2 hover:border-brand-primary"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFav ? 'fill-brand-primary text-brand-primary' : ''
                }`}
              />
              <span>{isFav ? 'Tersimpan di Favorit' : 'Simpan ke Favorit'}</span>
            </button>

            <Link
              to="/cs"
              className="h-12 px-6 rounded-full bg-brand-secondary text-white text-xs font-medium inline-flex items-center justify-center"
            >
              Tanya Stok via CS
            </Link>
          </div>

          {/* Accordion Detail Bahan & Perawatan */}
          <div className="rounded-2xl bg-bg-surface border border-border-subtle overflow-hidden">
            <button
              type="button"
              onClick={() => setDetailOpen((o) => !o)}
              className="w-full px-5 py-4 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-text-primary"
            >
              <span>Detail Bahan &amp; Perawatan</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${detailOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {detailOpen && (
              <div className="px-5 pb-5 text-xs text-text-secondary space-y-2 border-t border-border-subtle/70 pt-3">
                <p>Kelompok: {product.group}</p>
                <p>Motif &amp; Warna: {product.motifSubtitle}</p>
                <p>
                  Disarankan cuci lembut secara terpisah dan hindari jemur langsung di bawah sinar
                  matahari terik agar warna batik tetap terjaga.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <RecomendationSection
          title="Motif Pilihan Lainnya"
          products={relatedProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          layout="grid"
        />
      )}

    </div>
    {isZoomRoute && <MotifZoom product={product} />}
    </>
  );
}