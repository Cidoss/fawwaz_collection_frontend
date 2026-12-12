import { Link } from 'react-router-dom';
import { STORE_INFO } from '../data/Catalog';
import { EXPLORE_MENU_LINKS, HELP_CARDS } from '../data/StoreContent';
import InfoPageLayout from '../components/InfoPageLayout';

export default function InfoPage({ mode = 'menu' }) {
  if (mode === 'legal') {
    return (
      <InfoPageLayout
        eyebrow="INFORMASI TOKO"
        title="Privasi & Ketentuan"
        subtitle="Informasi berikut menjelaskan perilaku prototipe saat ini. Pemilik toko perlu mengonfirmasi kebijakan final sebelum situs digunakan sebagai layanan produksi."
        primaryCta={{ label: 'Hubungi CS', to: '/cs' }}
        secondaryLinks={[{ label: 'Kembali ke beranda', to: '/' }]}
      >
        <div className="max-w-3xl space-y-6">
          <section
            id="privasi"
            aria-labelledby="privacy-heading"
            className="scroll-mt-32 rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-3"
          >
            <h2 id="privacy-heading" className="font-display text-2xl text-text-primary">
              Kebijakan Privasi
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Pada prototipe ini, data akun demo, favorit, dan keranjang disimpan sementara
              di memori halaman. Data tersebut tidak dipertahankan setelah halaman dimuat ulang.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Nama penerima, alamat, pilihan pengiriman, dan rincian pesanan dimasukkan ke
              draf pesan WhatsApp saat Anda memilih untuk menghubungi toko. Pesan tidak
              dikirim sebelum Anda mengirimkannya sendiri melalui WhatsApp.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Setelah pesan dikirim, pengelolaan percakapan mengikuti layanan WhatsApp dan
              proses toko. Periode penyimpanan atau penghapusan data oleh toko belum
              ditetapkan pada prototipe ini.
            </p>
          </section>

          <section
            id="ketentuan"
            aria-labelledby="terms-heading"
            className="scroll-mt-32 rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-3"
          >
            <h2 id="terms-heading" className="font-display text-2xl text-text-primary">
              Syarat &amp; Ketentuan
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Harga, stok, dan biaya pengiriman yang ditampilkan merupakan informasi
              katalog atau estimasi. Toko perlu mengonfirmasi ketersediaan barang, ongkir,
              dan rincian akhir sebelum pesanan diproses.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Tombol checkout menyiapkan draf pesanan untuk WhatsApp, bukan pembayaran
              otomatis atau konfirmasi pesanan. Pembayaran dilakukan setelah toko
              mengonfirmasi stok dan memberi instruksi.
            </p>
          </section>
        </div>
      </InfoPageLayout>
    );
  }

  if (mode === 'bantuan') {
    return (
      <InfoPageLayout
        eyebrow="PANDUAN BELANJA"
        title="Bantuan & Informasi"
        subtitle={`${STORE_INFO.name} · ${STORE_INFO.address} · ${STORE_INFO.hours}`}
        cards={HELP_CARDS}
        primaryCta={{ label: 'Hubungi CS', to: '/cs' }}
        secondaryLinks={[{ label: 'Kembali ke beranda', to: '/' }]}
      />
    );
  }

  return (
    <InfoPageLayout
      title="Jelajahi Fawwaz"
      subtitle="Koleksi batik dan informasi toko dalam satu tempat."
      primaryCta={{ label: 'Kembali ke beranda', to: '/' }}
    >
      <div className="space-y-3">
        {EXPLORE_MENU_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="w-full h-14 px-6 rounded-2xl bg-bg-surface border border-border-subtle hover:border-brand-primary text-xs sm:text-sm font-medium text-text-primary flex items-center transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </InfoPageLayout>
  );
}