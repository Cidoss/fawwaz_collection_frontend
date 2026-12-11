import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Maximize2 } from 'lucide-react';
import { INITIAL_CATALOG, formatRupiah } from '../data/Catalog';
import ProductPurchaseForm from '../components/product/ProductPurchaseForm';
import RecomendationSection from '../components/RecomendationSection';
import MotifZoom from '../components/MotifZoom';

export default function ProductDetailPage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
  onAddToCart = () => {},
}) {
  const { variantId } = useParams();
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const product = catalog.find((item) => item.id === variantId);

  if (!product) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16 text-center space-y-4">
        <h1 className="font-display text-3xl text-text-primary">Produk tidak ditemukan</h1>
        <Link
          to="/koleksi/wanita"
          className="h-11 px-6 rounded-full bg-brand-primary text-white text-xs font-medium inline-flex items-center"
        >
          Kembali ke Koleksi Wanita
        </Link>
      </div>
    );
  }

  const isFav = favoriteIds.includes(product.id);
  const related = catalog.filter((item) => item.id !== product.id).slice(0, 5);

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-bg-surface border border-border-subtle aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full aspect-[3/4] object-cover"
          />
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            className="absolute bottom-4 right-4 h-10 px-4 rounded-full bg-bg-primary/90 border border-border-subtle text-xs font-medium text-text-primary inline-flex items-center gap-2 hover:border-brand-primary"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Perbesar Motif</span>
          </button>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
              {product.materialMeta}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl leading-snug text-text-primary">
              {product.name}
            </h1>
            <p className="text-xl font-semibold text-text-primary">
              {formatRupiah(product.price)}
            </p>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">{product.description}</p>

          <ProductPurchaseForm product={product} onAddToCart={onAddToCart} />

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              className="h-12 px-6 rounded-full border border-border-subtle bg-bg-surface text-xs font-medium text-text-primary inline-flex items-center gap-2 hover:border-brand-primary"
            >
              <Heart
                className={`w-4 h-4 ${isFav ? 'fill-brand-primary text-brand-primary' : ''}`}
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
        </div>
      </div>

      <RecomendationSection
        title="Motif Pilihan Lainnya"
        products={related}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        layout="grid"
      />

      {isZoomOpen && (
        <MotifZoom product={product} onClose={() => setIsZoomOpen(false)} />
      )}
    </div>
  );
}