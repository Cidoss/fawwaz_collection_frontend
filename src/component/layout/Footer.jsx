import { Link } from 'react-router-dom';
import { STORE_INFO } from '../../data/catalog';

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white mt-20">
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-display text-3xl leading-none">fawwaz</p>
              <p className="text-[10px] tracking-[0.28em] uppercase text-white/75 mt-1">
                COLLECTION
              </p>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Warisan motif, keanggunan masa kini. Batik pilihan untuk setiap cerita Anda.
            </p>
            <p className="text-xs text-white/60 leading-relaxed max-w-xs">
              {STORE_INFO.address} · Buka {STORE_INFO.hours}
            </p>
          </div>

          {/* Jelajahi */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-white">
              Jelajahi
            </h3>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link to="/koleksi/pria" className="hover:text-white transition-colors">
                  Batik Pria
                </Link>
              </li>
              <li>
                <Link to="/koleksi/wanita" className="hover:text-white transition-colors">
                  Batik Wanita
                </Link>
              </li>
              <li>
                <Link to="/koleksi/setelan" className="hover:text-white transition-colors">
                  Setelan &amp; Sarimbit
                </Link>
              </li>
              <li>
                <Link to="/konsultasi" className="hover:text-white transition-colors">
                  Grosir / Seragam
                </Link>
              </li>
            </ul>
          </div>

          {/* Bantuan */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-white">
              Bantuan
            </h3>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link to="/bantuan" className="hover:text-white transition-colors">
                  Panduan Ukuran
                </Link>
              </li>
              <li>
                <Link to="/bantuan" className="hover:text-white transition-colors">
                  Pengiriman
                </Link>
              </li>
              <li>
                <Link to="/bantuan" className="hover:text-white transition-colors">
                  Perawatan Batik
                </Link>
              </li>
              <li>
                <Link to="/konsultasi" className="hover:text-white transition-colors">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Pembayaran & Pengiriman */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-white">
              Pembayaran
            </h3>
            <div className="space-y-2 text-xs text-white/75">
              <p>QRIS · BCA</p>
              <p>Mandiri · BRI</p>
              <p className="pt-2 font-medium text-white">Pengiriman</p>
              <p>JNE · J&amp;T Express · SiCepat</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
          <p>© 2026 Fawwaz Collection. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-6">
            <Link to="/informasi" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
            <Link to="/informasi" className="hover:text-white transition-colors">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}