import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function HomeHero() {
  const scrollToRecommendations = () => {
    const el = document.getElementById('rekomendasi-hari-ini');
    if (el) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-10 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            KOLEKSI BATIK ASLI &amp; TERPERCAYA
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.12] tracking-tight text-text-primary">
            Keanggunan Motif Batik Pilihan Langsung dari Toko Kami
          </h1>

          <p className="text-[15px] text-text-secondary leading-relaxed max-w-md">
            Temukan koleksi kemeja, tunik, dan setelan batik eksklusif dengan kualitas
            jahitan terbaik untuk acara spesial maupun harian.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={scrollToRecommendations}
              className="h-[52px] px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover active:bg-text-primary text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <span>Jelajahi Koleksi</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <Link
              to="/konsultasi"
              className="h-[52px] px-7 rounded-full border border-text-primary/25 hover:border-text-primary text-text-primary text-sm font-medium inline-flex items-center justify-center transition-colors"
            >
              Belanja Grosir / Seragam
            </Link>
          </div>

          <p className="font-display italic text-[15px] text-text-secondary pt-4 pl-6">
            Motif penuh cerita. Kualitas yang terasa.
          </p>

          <div className="pt-8 flex items-center gap-8 text-[10px] tracking-[0.2em] uppercase text-text-secondary">
            <span>01 / 04</span>
            <span>THE HERITAGE EDIT: FAWWAZ COLLECTION</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[4/4.6] rounded-t-full rounded-b-[28px] overflow-hidden bg-bg-surface shadow-sm">
            <img
              src="/images/cat-sarimbit.webp"
              alt="Koleksi Batik Pilihan Fawwaz Collection"
              fetchPriority="high"
              className="w-full h-full aspect-[4/4.6] object-cover"
            />
            <div className="absolute bottom-0 inset-x-6 bg-bg-primary/95 backdrop-blur-sm rounded-t-2xl py-3.5 px-6 text-center">
              <p className="font-display italic text-sm text-text-primary">
                Dibalut tradisi, dikenakan sepenuh hati.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}