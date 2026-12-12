import { useEffect, useState } from 'react';
import { AlertCircle, MessageSquareQuote, RefreshCw } from 'lucide-react';
import { fetchCustomerReviews } from '../../service/api';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReviews = async () => {
    setIsLoading(true);
    setError('');

    try {
      const data = await fetchCustomerReviews();
      setReviews(data);
    } catch (err) {
      setError(
        err.message || 'Terjadi kesalahan jaringan saat mengambil data ulasan pelanggan.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  return (
    <section
      aria-labelledby="customer-reviews-heading"
      className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 border-t border-border-subtle"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary mb-2">
            ULASAN PELANGGAN
          </p>
          <h2
            id="customer-reviews-heading"
            className="font-display text-3xl sm:text-4xl text-text-primary"
          >
            Cerita Pembeli Fawwaz Collection
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mt-1.5">
            Pengalaman pelanggan berbelanja koleksi batik di gerai Thamrin City maupun pemesanan jarak jauh.
          </p>
        </div>
      </div>

      {/* STATE 1: LOADING */}
      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-3xl bg-bg-surface border border-border-subtle p-10 text-center space-y-2"
        >
          <p className="text-sm font-medium text-text-primary animate-pulse">
            Sedang memuat ulasan pelanggan...
          </p>
          <p className="text-xs text-text-secondary">
            Mengambil data terbaru dari server eksternal
          </p>
        </div>
      )}

      {/* STATE 2: ERROR + TOMBOL COBA LAGI */}
      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-3xl bg-red-50 border border-red-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3 text-red-900">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-700" />
            <div>
              <h3 className="text-sm font-semibold">Gagal Memuat Ulasan Pelanggan</h3>
              <p className="text-xs text-red-800 mt-1">{error}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadReviews}
            className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center gap-2 self-start sm:self-auto transition-colors shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}

      {/* STATE 3: SUCCESS (RENDER LIST DENGAN .MAP + KEY UNIK) */}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-bg-surface border border-border-subtle p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">
                      {item.reviewerName}
                    </h3>
                    <p className="text-[11px] text-text-secondary">{item.username}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-bg-primary border border-border-subtle flex items-center justify-center text-brand-primary shrink-0">
                    <MessageSquareQuote className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}