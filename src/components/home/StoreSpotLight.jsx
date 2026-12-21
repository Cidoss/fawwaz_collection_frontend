import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STORE_INFO } from '../../data/Catalog';

export default function StoreSpotlight() {
  return (
    <section className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-10 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* foto toko */}
        <div className="lg:col-span-6 relative rounded-[28px] overflow-hidden bg-bg-surface aspect-[16/11]">
          <img
            src="/images/store-interior.webp"
            loading="lazy"
            decoding="async"
            alt="Suasana Gerai Fawwaz Collection Thamrin City"
            className="w-full h-full aspect-[16/11] object-cover"
          />
          <span className="absolute bottom-4 left-4 bg-bg-primary/95 text-[10px] tracking-[0.14em] uppercase text-text-secondary px-3.5 py-1.5 rounded-full">
            ILUSTRASI SUASANA TOKO
          </span>
        </div>

        <div className="lg:col-span-6 space-y-5 lg:pl-6">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            DARI TOKO KAMI, UNTUK ANDA
          </p>

          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-text-primary">
            Lebih dekat dengan Fawwaz Collection.
          </h2>

          <p className="text-sm text-text-secondary leading-relaxed max-w-md">
            Lihat motifnya, rasakan bahannya. Temukan batik pilihan Anda langsung di
            toko atau konsultasikan kebutuhan seragam bersama kami.
          </p>

          <div className="pt-1">
            <p className="text-xs font-semibold text-text-primary">{STORE_INFO.address}</p>
            <p className="text-xs text-text-secondary mt-0.5">{STORE_INFO.hours}</p>
          </div>

          <div className="pt-2">
            <Link
              to="/konsultasi"
              className="h-12 px-7 rounded-full bg-brand-secondary hover:opacity-95 text-white text-xs font-medium inline-flex items-center gap-2 transition-opacity"
            >
              <span>Chat WhatsApp Toko</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}