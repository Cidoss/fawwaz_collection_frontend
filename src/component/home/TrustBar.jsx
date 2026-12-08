import { Store, Camera, Package } from 'lucide-react';
import { STORE_INFO } from '../../data/catalog';

export default function TrustBar() {
  const pillars = [
    {
      icon: Store,
      title: 'Toko Fisik Nyata',
      subtitle: STORE_INFO.address,
    },
    {
      icon: Camera,
      title: '100% Foto Real Pict',
      subtitle: 'Warna & motif sesuai pencahayaan asli',
    },
    {
      icon: Package,
      title: 'Melayani Ecer & Grosir',
      subtitle: 'Tersedia harga khusus seragam/kodian',
    },
  ];

  return (
    <section className="bg-bg-surface/80 border-y border-border-subtle">
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center shrink-0 text-brand-primary">
                  <Icon className="w-4 h-4" strokeWidth={1.7} />
                </div>
                <div>
                  <h2 className="text-xs font-semibold text-text-primary">{item.title}</h2>
                  <p className="text-xs text-text-secondary mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}