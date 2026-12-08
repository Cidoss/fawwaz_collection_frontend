import { Link } from 'react-router-dom';

export default function CategoryTiles() {
  const categories = [
    {
      title: 'Batik Wanita',
      subtitle: 'Blus & tunik',
      to: '/koleksi/wanita',
      image: '/images/cat-wanita.webp',
    },
    {
      title: 'Setelan / One-Set',
      subtitle: 'Serasi dalam satu gaya',
      to: '/koleksi/setelan',
      image: '/images/cat-setelan.webp',
    },
    {
      title: 'Kemeja Batik Pria',
      subtitle: 'Klasik, penuh karakter',
      to: '/koleksi/pria',
      image: '/images/cat-pria.webp',
    },
    {
      title: 'Sarimbit & Seragam',
      subtitle: 'Kebersamaan yang bermakna',
      to: '/koleksi/sarimbit',
      image: '/images/cat-sarimbit.webp',
    },
  ];

  return (
    <section className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12">
      <div className="mb-8">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
          UNTUK SETIAP CERITA ANDA
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-text-primary">
          Temukan Gaya Pilihan
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.title}
            to={cat.to}
            className="group relative aspect-[3/3.6] rounded-t-full rounded-b-3xl overflow-hidden bg-bg-surface block"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="font-display text-xl leading-snug">{cat.title}</h3>
              <p className="text-xs text-white/80 mt-0.5">{cat.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}