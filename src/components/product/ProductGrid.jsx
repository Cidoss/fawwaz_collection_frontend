import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  favoriteIds,
  onToggleFavorite,
  showGroupHeadings = true,
}) {
  // Conditional rendering saat data kosong (Syarat Tugas Bab 6)
  if (!products || products.length === 0) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16 text-center">
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-10">
          <p className="font-display text-xl text-text-primary">Belum ada data Produk</p>
          <p className="text-sm text-text-secondary mt-2">
            Silakan tambahkan koleksi motif batik baru atau muat ulang halaman.
          </p>
        </div>
      </div>
    );
  }

  const groupOrder = [
    'Blus Batik Doby Ritsleting Belakang',
    'Tunik Kombinasi Batik Doby dan Toyobo',
    'Kemeja Batik Kombinasi Kerah Rempel',
  ];

  const remainingGroups = [
    ...new Set(products.map((item) => item.group).filter((g) => !groupOrder.includes(g))),
  ];
  const allGroups = [...groupOrder, ...remainingGroups];

  const renderGrid = (items) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );

  if (!showGroupHeadings) {
    return renderGrid(products);
  }

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] space-y-16">
      {allGroups.map((groupName) => {
        const items = products.filter((p) => p.group === groupName);
        if (items.length === 0) return null;

        return (
          <section key={groupName}>
            <div className="mb-6">
              <h2 className="font-display text-2xl sm:text-[28px] text-text-primary">
                {groupName}
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                {items.length} pilihan warna dan motif
              </p>
            </div>

            {renderGrid(items)}
          </section>
        );
      })}
    </div>
  );
}