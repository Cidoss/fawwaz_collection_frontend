import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatRupiah } from '../../data/Catalog';
import {
  fetchAllProducts,
  fetchOrderStats,
  fetchProductStats,
  fetchUsers,
} from '../../service/api';
import { PageError, PageLoading } from '../../components/PageAsyncState';
import AiRecommendationCard from '../../components/admin/AiRecommendationCard';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setError('');
    try {
      const [productStats, orderStats, products, customers] = await Promise.all([
        fetchProductStats(),
        fetchOrderStats(),
        fetchAllProducts('PUBLISHED'),
        fetchUsers('CUSTOMER'),
      ]);
      setData({
        productStats,
        orderStats,
        customerCount: customers.length,
        recommended: products.filter((p) => p.isRecommended),
      });
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (error) return <PageError title="Gagal Memuat Ringkasan" error={error} onRetry={loadDashboard} />;
  if (!data) return <PageLoading message="Memuat ringkasan toko..." />;

  const { productStats, orderStats, recommended, customerCount } = data;

  const cards = [
    { label: 'Omzet Produk (Selesai)', value: formatRupiah(orderStats.productRevenue) },
    { label: 'Pesanan Baru', value: `${orderStats.newOrders} pesanan`, to: '/admin/pesanan' },
    { label: 'Unit Terjual', value: `${orderStats.unitsSold} unit` },
    { label: 'Pelanggan Terdaftar', value: `${customerCount} akun` },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const content = (
            <>
              <h2 className="text-xs font-medium text-text-secondary">{card.label}</h2>
              <p className="font-sans text-2xl font-semibold text-text-primary">{card.value}</p>
            </>
          );
          const className = 'rounded-3xl bg-bg-surface border border-border-subtle p-5 space-y-2 block';
          return card.to ? (
            <Link key={card.label} to={card.to} className={`${className} hover:border-brand-primary`}>
              {content}
            </Link>
          ) : (
            <section key={card.label} className={className}>
              {content}
            </section>
          );
        })}
      </div>

      {orderStats.totalOrders === 0 && (
        <p role="status" className="text-xs text-text-secondary">
          Belum ada pesanan yang tercatat.
        </p>
      )}

      {/* Pilihan Toko di kartu bawah ikut dimuat ulang setelah usulan AI disetujui */}
      <AiRecommendationCard onApproved={loadDashboard} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-3">
          <h2 className="font-display text-2xl text-text-primary">Katalog &amp; Stok</h2>
          <p className="text-sm text-text-secondary">
            <strong>{productStats.totalProducts} varian</strong> ({productStats.byStatus.PUBLISHED}{' '}
            terbit) dengan total <strong>{productStats.totalStock} unit</strong>.{' '}
            <strong>{productStats.totalUnallocated} unit</strong> belum dialokasikan ke ukuran S–XXL.
          </p>

          {productStats.lowStock.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-red-700">Stok menipis:</p>
              <ul className="space-y-1 text-xs text-text-primary">
                {productStats.lowStock.slice(0, 5).map((item) => (
                  <li key={`${item.variantId}-${item.size}`} className="truncate">
                    {item.name} · ukuran {item.size}: <strong>{item.quantity}</strong> pcs
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/admin/stok"
              className="inline-flex h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium items-center"
            >
              Buka Matriks Stok
            </Link>
            <Link
              to="/admin/produk"
              className="inline-flex h-11 px-6 rounded-full border border-border-subtle text-xs font-medium items-center"
            >
              Kelola Produk
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-3">
          <h2 className="font-display text-2xl text-text-primary">Rekomendasi Harian</h2>
          <p className="text-sm text-text-secondary">
            Etalase menampilkan maksimal {productStats.maxRecommended} varian terbit berlabel{' '}
            <strong>Pilihan Toko</strong>. Saat ini dipilih:{' '}
            <strong>{productStats.recommendedPublished} varian</strong>.
          </p>
          {recommended.length === 0 ? (
            <p role="status" className="text-xs text-text-secondary">
              Belum ada produk rekomendasi yang terbit.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs text-text-primary">
              {recommended.map((item) => (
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
