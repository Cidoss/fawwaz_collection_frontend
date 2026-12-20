import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { formatRupiah } from '../data/Catalog';
import { fetchOrders, updateOrderStatus } from '../service/api';
import { ORDER_STATUS_META } from '../utils/order';

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Jakarta',
});

/**
 * Riwayat pesanan milik pelanggan yang sedang login.
 * Backend hanya mengembalikan pesanan pemilik token, jadi pelanggan lain tidak bisa melihatnya.
 */
export default function MyOrders({ onOrderCancelled = () => {} }) {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = useCallback(async () => {
    try {
      setOrders(await fetchOrders());
      setStatus('ready');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleCancel = async (order) => {
    const reason = window.prompt(`Batalkan pesanan ${order.id}? Tulis alasan (opsional):`);
    if (reason === null) return;
    setCancellingId(order.id);
    try {
      await updateOrderStatus(order.id, 'DIBATALKAN', reason.trim() || 'Dibatalkan pelanggan');
      await loadOrders();
      onOrderCancelled();
    } catch (err) {
      window.alert(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-4">
      <h2 className="font-display text-2xl text-text-primary">Pesanan Saya</h2>

      {status === 'loading' && <p className="text-xs text-text-secondary">Memuat pesanan...</p>}
      {status === 'error' && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
      {status === 'ready' && orders.length === 0 && (
        <p className="text-xs text-text-secondary">Belum ada pesanan.</p>
      )}

      {orders.length > 0 && (
        <ul className="space-y-3">
          {orders.map((order) => {
            const meta = ORDER_STATUS_META[order.status];
            const units = order.items.reduce((sum, item) => sum + item.quantity, 0);
            return (
              <li
                key={order.id}
                className="rounded-2xl bg-bg-primary border border-border-subtle p-4 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-text-primary">{order.id}</span>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-medium ${meta.className}`}
                  >
                    {meta.label}
                  </span>
                </div>
                <p className="text-text-secondary">
                  {dateFormatter.format(new Date(order.createdAt))} · {units} pcs ·{' '}
                  <strong className="text-text-primary">{formatRupiah(order.grandTotal)}</strong>
                </p>
                <p className="text-text-secondary">
                  {order.items.map((item) => `${item.productName} (${item.size}) ×${item.quantity}`).join(', ')}
                </p>
                {order.status === 'BARU' && (
                  <button
                    type="button"
                    onClick={() => handleCancel(order)}
                    disabled={cancellingId === order.id}
                    className="h-9 px-4 rounded-full border border-red-200 text-red-700 hover:bg-red-50 text-[11px] font-medium inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {cancellingId === order.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Batalkan Pesanan
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
