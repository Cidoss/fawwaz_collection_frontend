import { Link } from 'react-router-dom';
import { ZoomIn, ArrowLeft } from 'lucide-react';

export default function MotifZoom({ product }) {
  if (!product) return null;

  const zoomSrc = product.modelImage || product.image;

  return (
    <section className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary inline-flex items-center gap-1.5">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>INSPEKSI SERAT &amp; MOTIF</span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl text-text-primary mt-1">
            {product.name}
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            {product.motifSubtitle} · {product.materialMeta}
          </p>
        </div>

        <Link
          to={`/produk/${product.id}`}
          className="h-11 px-6 rounded-full bg-text-primary hover:bg-brand-primary text-white text-xs font-medium inline-flex items-center gap-2 self-start sm:self-auto transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Detail</span>
        </Link>
      </div>

      <div className="rounded-[32px] overflow-hidden bg-bg-surface border border-border-subtle p-4 sm:p-8">
        <img
          src={zoomSrc}
          alt={`Perbesaran motif ${product.name}`}
          className="w-full max-h-[780px] aspect-[3/4] object-contain mx-auto rounded-2xl"
        />
      </div>
    </section>
  );
}