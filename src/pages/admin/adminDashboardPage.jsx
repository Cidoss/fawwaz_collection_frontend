import { Link } from 'react-router-dom';
import { formatRupiah } from '../../data/Catalog';

export default function AdminDashboardPage({
  adminState,
  customerCount = adminState.customers?.length ?? 0,
}) {
  const { products = [], orders = [] } = adminState;

  const newOrders = orders.filter((o) => o.status === 'BARU');
  const completedOrders = orders.filter((o) => o.status === 'SELESAI');
  const totalRevenue = completedOrders.reduce(
    (sum, o) => sum + ((o.subtotal || 0) - (o.discount || 0)),
    0
  );
  const totalUnitsSold = completedOrders.reduce(
    (sum, o) => sum + o.items.reduce((s, item) => s + item.quantity, 0),
    0
  );
  const totalUnallocated = products.reduce((sum, p) => sum + (p.unallocated || 0), 0);
  const activeRecommended = products.filter((p) => p.isRecommended && p.status === 'PUBLISHED');

  const cards = [
    { label: 'Omzet Produk (Selesai)', value: formatRupiah(totalRevenue) },
    { label: 'Pesanan Baru', value: `${newOrders.length} pesanan` },
    { label: 'Unit Terjual', value: `${totalUnitsSold} unit` },
    { label: 'Pelanggan Terdaftar', value: `${customerCount} akun` },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <section
            key={card.label}
            className="rounded-3xl bg-bg-surface border border-border-subtle p-5 space-y-2"
          >
            <h2 className="text-xs font-medium text-text-secondary">{card.label}</h2>
            <p className="font-sans text-2xl font-semibold text-text-primary">{card.value}</p>
          </section>
        ))}
      </div>

      {(orders.length === 0 || customerCount === 0) && (
        <div role="status" className="space-y-1 text-xs text-text-secondary">
          {orders.length === 0 && <p>Belum ada pesanan yang tercatat.</p>}
          {customerCount === 0 && <p>Belum ada pelanggan terdaftar.</p>}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-3">
          <h2 className="font-display text-2xl text-text-primary">Alokasi Stok</h2>
          {products.length === 0 ? (
            <p role="status" className="text-sm text-text-secondary">
              Belum ada varian produk untuk dialokasikan.
            </p>
          ) : (
            <p className="text-sm text-text-secondary">
              Saat ini terdapat <strong>{products.length} varian</strong> dengan{' '}
              <strong>{totalUnallocated} unit</strong> belum dialokasikan ke ukuran S–XXL.
            </p>
          )}
          <Link
            to="/admin/stok"
            className="inline-flex h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium items-center"
          >
            Buka Matriks Stok
          </Link>
        </div>

        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-3">
          <h2 className="font-display text-2xl text-text-primary">Rekomendasi Harian</h2>
          <p className="text-sm text-text-secondary">
            Etalase menampilkan maksimal 5 varian terbit berlabel <strong>Pilihan Toko</strong>.
            Saat ini dipilih: <strong>{activeRecommended.length} varian</strong>.
          </p>
          {activeRecommended.length === 0 ? (
            <p role="status" className="text-xs text-text-secondary">
              Belum ada produk rekomendasi yang terbit.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs text-text-primary">
              {activeRecommended.slice(0, 5).map((item) => (
                <li key={item.id} className="truncate">
                  {item.name} ({formatRupiah(item.price)})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}