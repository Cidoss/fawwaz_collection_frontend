import { Link } from 'react-router-dom';
import { HOME_CATEGORIES } from '../data/categories';
import { STORE_INFO } from '../data/Catalog';

const CATEGORY_COPY = {
  pria: 'Lihat inspirasi kemeja batik pria. Tanyakan pilihan motif, ukuran, dan ketersediaan langsung kepada toko.',
  setelan:
    'Lihat inspirasi setelan batik untuk tampilan serasi. Hubungi toko untuk memastikan produk dan ukuran yang tersedia.',
  sarimbit:
    'Lihat inspirasi batik serasi untuk keluarga atau kebutuhan seragam. Rincian motif dan ketersediaan dapat dikonsultasikan ke toko.',
};

export default function CategoryInspirationPage({ category }) {
  const content = HOME_CATEGORIES.find((item) => item.id === category);

  if (!content || !CATEGORY_COPY[category]) {
    return null;
  }

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-text-secondary">
        <Link to="/" className="hover:text-brand-primary">
          Beranda
        </Link>
        <span aria-hidden="true" className="mx-2">/</span>
        <span aria-current="page" className="text-text-primary">{content.title}</span>
      </nav>

      <section
        aria-labelledby="category-inspiration-heading"
        className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12"
      >
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            INSPIRASI KOLEKSI
          </p>
          <h1
            id="category-inspiration-heading"
            className="font-display text-4xl sm:text-5xl leading-tight text-text-primary"
          >
            {content.title}
          </h1>
          <p className="font-display text-xl italic text-brand-secondary">
            {content.subtitle}
          </p>
          <p className="max-w-lg text-sm text-text-secondary leading-relaxed">
            {CATEGORY_COPY[category]}
          </p>
          <p className="text-xs text-text-secondary">
            Foto inspirasi, bukan konfirmasi stok. Kunjungi kami di {STORE_INFO.address}.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/cs"
              className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
            >
              Tanya Motif &amp; Stok
            </Link>
            <Link
              to="/koleksi/wanita"
              className="h-12 px-6 rounded-full border border-border-subtle bg-bg-primary text-text-primary text-xs font-medium inline-flex items-center justify-center hover:border-brand-primary transition-colors"
            >
              Lihat Koleksi Wanita
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/4.6] max-h-[680px] overflow-hidden rounded-t-full rounded-b-[28px] bg-bg-surface">
            <img
              src={content.image}
              alt={`Inspirasi ${content.title}`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
