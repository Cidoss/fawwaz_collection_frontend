import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';

export function PageLoading({ message = 'Memuat data halaman...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center space-y-4"
    >
      <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
      <div className="space-y-1">
        <p className="font-display text-2xl sm:text-3xl text-text-primary">{message}</p>
        <p className="text-xs sm:text-sm text-text-secondary">
          Mohon tunggu sebentar, sedang menyinkronkan data Fawwaz Collection
        </p>
      </div>
    </div>
  );
}

export function PageError({ title = 'Gagal Memuat Data', error, onRetry }) {
  return (
    <div
      role="alert"
      className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center"
    >
      <div className="max-w-md w-full rounded-3xl bg-bg-surface border border-red-200 p-8 sm:p-10 space-y-5">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-700 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl text-text-primary">{title}</h1>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{error}</p>
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Coba Lagi</span>
        </button>
      </div>
    </div>
  );
}