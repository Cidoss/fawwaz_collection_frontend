import { useCallback, useEffect, useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { formatRupiah } from '../../data/Catalog';
import { fetchOrders, updateOrderStatus } from '../../service/api';
import { NEXT_ORDER_STATUS, ORDER_STATUS_META } from '../../utils/order';
import { PageError, PageLoading } from '../../components/PageAsyncState';

const FILTERS = ['', 'BARU', 'DIPROSES', 'DIKIRIM', 'SELESAI', 'DIBATALKAN'];

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Jakarta',
});

function StatusBadge({ status }) {
  const meta = ORDER_STATUS_META[status];
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full border text-[11px] font-medium ${meta.className}`}>
      {meta.label}
    </span>
  );
}

export default function AdminOrdersPage({ onCatalogChanged = () => {} }) {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('BARU');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoadError('');
    try {
      setOrders(await fetchOrders(filter || undefined));
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleChangeStatus = async (order, nextStatus) => {
    let reason = '';
    if (nextStatus === 'DIBATALKAN') {
      const answer = window.prompt(
        `Batalkan pesanan ${order.id}? Stok akan dikembalikan.\nTulis alasan pembatalan:`
      );
      if (answer === null) return;
      reason = answer.trim();
    } else if (nextStatus === 'DIKIRIM') {
      const answer = window.prompt('Nomor resi JNE (opsional):');
      if (answer === null) return;
      reason = answer.trim() ? `Resi JNE: ${answer.trim()}` : '';
    }

    setUpdatingId(order.id);
    setFeedback({ type: '', text: '' });
    try {
      const updated = await updateOrderStatus(order.id, nextStatus, reason);
      setFeedback({
        type: 'success',
        text: `Pesanan ${updated.id} sekarang berstatus ${ORDER_STATUS_META[updated.status].label}.`,
      });
      await loadOrders();
      if (nextStatus === 'DIBATALKAN') onCatalogChanged();
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status pesanan">
        {FILTERS.map((status) => (
          <button
            key={status || 'semua'}
            type="button"
            aria-pressed={filter === status}
            onClick={() => {
              setIsLoading(true);
              setFilter(status);
            }}
            className={`h-9 px-4 rounded-full border text-xs font-medium ${
              filter === status
                ? 'bg-text-primary text-white border-text-primary'
                : 'bg-white border-border-subtle hover:border-text-primary'
            }`}
          >
            {status ? ORDER_STATUS_META[status].label : 'Semua'}
          </button>
        ))}
      </div>

      {feedback.text && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`rounded-2xl px-4 py-3 text-xs border ${
            feedback.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-green-50 border-green-200 text-green-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {isLoading ? (
        <PageLoading message="Memuat pesanan..." />
      ) : loadError ? (
        <PageError title="Gagal Memuat Pesanan" error={loadError} onRetry={loadOrders} />
      ) : orders.length === 0 ? (
        <p className="rounded-3xl bg-bg-surface border border-border-subtle p-8 text-center text-sm text-text-secondary">
          Belum ada pesanan{filter ? ` berstatus ${ORDER_STATUS_META[filter].label.toLowerCase()}` : ''}.
        </p>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => {
            const isOpen = expandedId === order.id;
            const units = order.items.reduce((sum, item) => sum + item.quantity, 0);
            return (
              <li key={order.id} className="rounded-3xl bg-bg-surface border border-border-subtle">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : order.id)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-left"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-text-primary">{order.id}</p>
                    <p className="text-xs text-text-secondary">
                      {order.recipientName} · {units} pcs · {dateFormatter.format(new Date(order.createdAt))}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums">{formatRupiah(order.grandTotal)}</span>
                    <StatusBadge status={order.status} />
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 space-y-4 border-t border-border-subtle pt-4 text-xs">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1 text-text-secondary">
                        <p>
                          <strong className="text-text-primary">Penerima:</strong> {order.recipientName}
                          {order.phone && ` (${order.phone})`}
                        </p>
                        <p>
                          <strong className="text-text-primary">Alamat:</strong> {order.address}
                        </p>
                        <p>
                          <strong className="text-text-primary">Kirim:</strong> {order.shippingLabel} ·{' '}
                          {order.paymentMethod}
                        </p>
                        {order.note && (
                          <p>
                            <strong className="text-text-primary">Catatan:</strong> {order.note}
                          </p>
                        )}
                      </div>
                      <ol className="space-y-1 text-text-secondary">
                        {order.statusHistory.map((step, index) => (
                          <li key={index}>
                            {dateFormatter.format(new Date(step.at))} ·{' '}
                            <strong className="text-text-primary">{ORDER_STATUS_META[step.status].label}</strong>
                            {step.reason && ` (${step.reason})`}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-2xl bg-bg-primary border border-border-subtle p-3 space-y-1">
                      {order.items.map((item) => (
                        <div key={`${item.variantId}-${item.size}`} className="flex justify-between gap-3">
                          <span>
                            {item.productName} ({item.size}) ×{item.quantity}
                          </span>
                          <span className="tabular-nums">{formatRupiah(item.lineTotal)}</span>
                        </div>
                      ))}
                      <div className="flex justify-between gap-3 text-text-secondary border-t border-border-subtle pt-1">
                        <span>Ongkir</span>
                        <span className="tabular-nums">{formatRupiah(order.shippingFee)}</span>
                      </div>
                    </div>

                    {NEXT_ORDER_STATUS[order.status].length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {NEXT_ORDER_STATUS[order.status].map((next) => (
                          <button
                            key={next}
                            type="button"
                            disabled={updatingId === order.id}
                            onClick={() => handleChangeStatus(order, next)}
                            className={`h-10 px-5 rounded-full text-xs font-medium inline-flex items-center gap-2 disabled:opacity-50 ${
                              next === 'DIBATALKAN'
                                ? 'border border-red-200 text-red-700 hover:bg-red-50'
                                : 'bg-brand-primary hover:bg-brand-primary-hover text-white'
                            }`}
                          >
                            {updatingId === order.id && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            {next === 'DIBATALKAN' ? 'Batalkan' : `Tandai ${ORDER_STATUS_META[next].label}`}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
