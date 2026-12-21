export default function LoadMoreButton({ shown, total, onClick }) {
  if (shown >= total) return null;

  return (
    <div className="flex flex-col items-center gap-3 pt-2">
      <p className="text-xs text-text-secondary">
        Menampilkan {shown} dari {total} produk
      </p>
      <button
        type="button"
        onClick={onClick}
        className="h-11 px-6 rounded-full border border-border-subtle bg-bg-primary text-text-primary text-xs font-medium hover:border-brand-primary transition-colors"
      >
        Muat lebih banyak
      </button>
    </div>
  );
}
