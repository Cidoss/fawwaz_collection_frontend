import { useCallback, useEffect, useState } from 'react';
import { Check, Loader2, Sparkles, X } from 'lucide-react';
import { formatRupiah } from '../../data/Catalog';
import {
  approveAiRecommendation,
  fetchTodayAiRecommendation,
  rejectAiRecommendation,
  requestAiRecommendation,
} from '../../service/api';

const MIN_BRIEF = 10;
const MAX_BRIEF = 300;

const STATUS_LABEL = {
  MENUNGGU: 'Menunggu persetujuan',
  DISETUJUI: 'Disetujui',
  DITOLAK: 'Ditolak',
};

const formatTime = (value) =>
  new Date(value).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

export default function AiRecommendationCard({ onApproved }) {
  const [today, setToday] = useState(null);
  const [brief, setBrief] = useState('');
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const applyToday = useCallback((result) => {
    setToday(result);
    const items = result.recommendation?.items ?? [];
    // semua usulan dicentang dulu, admin tinggal buang yang gak cocok
    setSelected(items.map((item) => item.productId));
  }, []);

  useEffect(() => {
    fetchTodayAiRecommendation()
      .then(applyToday)
      .catch((err) => setError(err.message));
  }, [applyToday]);

  const recommendation = today?.recommendation;
  const isPending = recommendation?.status === 'MENUNGGU';
  const trimmedBrief = brief.trim();

  const handleRequest = async (event) => {
    event.preventDefault();
    setBusy('request');
    setError('');
    try {
      const result = await requestAiRecommendation(trimmedBrief);
      applyToday({ ...today, ...result });
      setBrief('');
    } catch (err) {
      // 503 layanan AI mati, 429 kuota harian habis, 400 arahan gak valid
      setError(err.message);
    } finally {
      setBusy('');
    }
  };

  const decide = async (action) => {
    setBusy(action);
    setError('');
    try {
      const updated =
        action === 'approve'
          ? await approveAiRecommendation(recommendation.id, selected)
          : await rejectAiRecommendation(recommendation.id);
      setToday((current) => ({ ...current, recommendation: updated }));
      if (action === 'approve') onApproved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy('');
    }
  };

  const toggle = (productId) =>
    setSelected((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );

  return (
    <section className="rounded-3xl bg-bg-surface border border-border-subtle p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Asisten AI
          </p>
          <h2 className="font-display text-2xl text-text-primary">Rekomendasi AI Hari Ini</h2>
          <p className="text-sm text-text-secondary">
            Ceritakan tren yang kamu lihat, AI mencarikan produk kita yang paling cocok untuk
            Pilihan Toko.
          </p>
        </div>
        {today && (
          <span className="rounded-full border border-border-subtle px-3 py-1 text-xs text-text-secondary">
            Sisa {today.remainingToday} permintaan hari ini
          </span>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!today && !error && (
        <p role="status" className="text-sm text-text-secondary">
          Memuat rekomendasi hari ini...
        </p>
      )}

      {today && recommendation && !isPending && (
        <p role="status" className="text-xs text-text-secondary">
          Usulan terakhir ({formatTime(recommendation.createdAt)}){' '}
          <strong>{STATUS_LABEL[recommendation.status].toLowerCase()}</strong>
          {recommendation.decidedByName && ` oleh ${recommendation.decidedByName}`}.
        </p>
      )}

      {today && !isPending && (
        <form onSubmit={handleRequest} className="space-y-3">
          <label htmlFor="ai-brief" className="block text-sm font-medium text-text-primary">
            Tren apa yang kamu lihat hari ini?
          </label>
          <textarea
            id="ai-brief"
            value={brief}
            onChange={(event) => setBrief(event.target.value)}
            maxLength={MAX_BRIEF}
            rows={3}
            placeholder="Contoh: model tunik warna gelap lagi banyak dicari buat acara kantor, tampilkan produk kita yang mirip."
            className="w-full rounded-2xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-text-secondary">
              {trimmedBrief.length}/{MAX_BRIEF} karakter · minimal {MIN_BRIEF}
            </span>
            <button
              type="submit"
              disabled={busy !== '' || trimmedBrief.length < MIN_BRIEF || today.remainingToday === 0}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-primary px-6 text-xs font-medium text-white hover:bg-brand-primary-hover disabled:opacity-50"
            >
              {busy === 'request' ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              )}
              {busy === 'request' ? 'AI sedang memilih...' : 'Minta rekomendasi AI'}
            </button>
          </div>
        </form>
      )}

      {isPending && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-bg-primary border border-border-subtle px-4 py-3 space-y-1">
            <p className="text-xs text-text-secondary">Arahan tren dari {recommendation.createdByName}:</p>
            <p className="text-sm text-text-primary italic">"{recommendation.brief}"</p>
          </div>

          {recommendation.source === 'FALLBACK' && (
            <p role="status" className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
              AI tidak memberi hasil yang valid, jadi ini pilihan cadangan dari data penjualan dan
              stok. Tetap cek sebelum disetujui.
            </p>
          )}

          <ul className="space-y-3">
            {recommendation.items.map((item) => (
              <li key={item.productId}>
                <label className="flex gap-3 rounded-2xl border border-border-subtle p-3 cursor-pointer has-[:checked]:border-brand-primary">
                  <input
                    type="checkbox"
                    checked={selected.includes(item.productId)}
                    onChange={() => toggle(item.productId)}
                    className="mt-1 h-4 w-4 accent-brand-primary"
                  />
                  {item.product?.image && (
                    <img
                      src={item.product.image}
                      alt=""
                      loading="lazy"
                      className="h-20 w-16 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <span className="min-w-0 space-y-1">
                    <span className="block text-sm font-medium text-text-primary">
                      {item.product?.name ?? item.productId}
                    </span>
                    <span className="block text-xs text-text-secondary">
                      {item.product?.motif}
                      {item.product && ` · ${formatRupiah(item.product.price)}`}
                    </span>
                    <span className="block text-sm text-text-primary">{item.reason}</span>
                    {item.product && (
                      // data asli dari database, biar alasan AI bisa dicek
                      <span className="block text-xs text-text-secondary">
                        Data toko: stok {item.product.stock} pcs · terjual 30 hari{' '}
                        {item.product.sold30Days} pcs
                      </span>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>

          <p className="text-xs text-text-secondary">
            Alasan ditulis AI dan bisa keliru. Menyetujui akan <strong>mengganti seluruh Pilihan
            Toko</strong> di beranda dengan produk yang dicentang.
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => decide('approve')}
              disabled={busy !== '' || selected.length === 0}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-primary px-6 text-xs font-medium text-white hover:bg-brand-primary-hover disabled:opacity-50"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              {busy === 'approve' ? 'Menyimpan...' : `Setujui ${selected.length} produk`}
            </button>
            <button
              type="button"
              onClick={() => decide('reject')}
              disabled={busy !== ''}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border-subtle px-6 text-xs font-medium text-text-primary hover:border-brand-primary disabled:opacity-50"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              Tolak
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
