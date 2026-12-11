import { Link } from 'react-router-dom';
import { STORE_INFO } from '../data/Catalog';
import { EXPLORE_MENU_LINKS, HELP_CARDS } from '../data/StoreContent';
import InfoPageLayout from '../components/InfoPageLayout';

export default function InfoPage({ mode = 'menu' }) {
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