import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { STORE_INFO, formatRupiah } from '../data/Catalog';

export default function ConsultationPanel({
  cartItems = [],
  totalEstimate = 0,
  currentUser = null,
}) {
  const buildWhatsAppUrl = () => {
    const senderLine = currentUser
      ? `Nama: ${currentUser.name || 'Pelanggan'} (${currentUser.phone || currentUser.id})\n`
      : '';

    let message = `Halo ${STORE_INFO.name}, saya ingin berkonsultasi mengenai stok, harga, dan pemesanan batik:\n${senderLine}\n`;

    if (cartItems.length > 0) {
      cartItems.forEach((item, idx) => {
        message += `${idx + 1}. ${item.product.name} — Ukuran ${item.size} × ${
          item.quantity
        } pcs (${formatRupiah(item.product.price * item.quantity)})\n`;
      });
      message += `\nEstimasi total sementara: ${formatRupiah(totalEstimate)}\n`;
    } else {
      message += `- Tanya ketersediaan motif / pemesanan ecer atau grosir seragam\n`;
    }

    message += `\nMohon konfirmasi stok & detailnya. Terima kasih.`;
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="rounded-[28px] overflow-hidden aspect-[16/6.5] bg-bg-surface border border-border-subtle">
          <img
            src="/images/store-interior.jpg"
            alt="Suasana Gerai Fawwaz Collection"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-[10px] tracking-[0.16em] uppercase text-text-secondary">
          GERAI FISIK · {STORE_INFO.address}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-bg-surface p-5 space-y-1.5">
          <h2 className="font-display text-lg text-text-primary">Lokasi &amp; Jam Buka</h2>
          <p className="text-xs font-medium text-text-primary">{STORE_INFO.name}</p>
          <p className="text-xs text-text-secondary">{STORE_INFO.address}</p>
          <p className="text-xs text-text-secondary pt-1">{STORE_INFO.hours}</p>
        </div>

        <div className="rounded-3xl bg-bg-surface p-5 space-y-1.5">
          <h2 className="font-display text-lg text-text-primary">Ecer, Grosir &amp; Seragam</h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            Sebutkan nama motif, warna, ukuran (S–XXL), dan jumlah. Untuk seragam atau
            grosir, informasikan kebutuhan seri dan tanggal acara.
          </p>
        </div>

        <div className="rounded-3xl bg-bg-surface p-5 space-y-1.5">
          <h2 className="font-display text-lg text-text-primary">WhatsApp Resmi</h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            Nomor: <strong className="text-text-primary">{STORE_INFO.whatsappDisplay}</strong>.
            {cartItems.length > 0
              ? ` ${cartItems.length} item keranjang akan otomatis masuk ke draf pesan.`
              : ' Pesan otomatis siap dikirim untuk konsultasi katalog.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 px-7 rounded-full bg-brand-secondary hover:opacity-95 text-white text-xs font-medium inline-flex items-center gap-2 transition-opacity"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Chat WhatsApp Toko ({STORE_INFO.whatsappDisplay})</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <Link
          to="/keranjang"
          className="h-12 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center transition-colors"
        >
          Lihat Keranjang ({cartItems.length})
        </Link>

        <Link
          to="/bantuan"
          className="h-11 px-5 rounded-full bg-bg-surface hover:bg-border-subtle/60 text-brand-primary text-xs font-medium inline-flex items-center"
        >
          Panduan Belanja
        </Link>
      </div>
    </div>
  );
}