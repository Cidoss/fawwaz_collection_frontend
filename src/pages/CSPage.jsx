import { INITIAL_CATALOG, STORE_INFO } from '../data/Catalog';
import { CS_TOPIC_OPTIONS } from '../data/StoreContent';
import ConsultationPanel from '../components/ConsultationPanel';

export default function CSPage({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  cartItems = [],
  totalEstimate = 0,
  currentUser = null,
}) {
  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          CS · {STORE_INFO.name.toUpperCase()}
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Customer Service &amp; Grosir
        </h1>
        <p className="text-sm text-text-secondary">
          Tanya stok ukuran, pemesanan grosir/seragam, atau kirim rincian belanja melalui WhatsApp toko.
        </p>
      </div>

      <ConsultationPanel
        catalog={catalog}
        cartLines={cartLines}
        cartItems={cartItems}
        totalEstimate={totalEstimate}
        currentUser={currentUser}
        topicOptions={CS_TOPIC_OPTIONS}
      />
    </div>
  );
}