import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Search, Sparkles } from 'lucide-react';
import { formatRupiah } from '../../data/Catalog';
import { findProductsWithAi } from '../../service/api';

const MAX_MESSAGE = 300;

function ProfileChips({ profile }) {
  const chips = [
    profile.heightCm && `Tinggi ${profile.heightCm} cm`,
    profile.weightKg && `Berat ${profile.weightKg} kg`,
    profile.occasion && `Acara: ${profile.occasion}`,
    profile.impression && `Kesan: ${profile.impression}`,
    profile.color && `Warna: ${profile.color}`,
  ].filter(Boolean);
  if (chips.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Yang dibaca AI dari tulisanmu">
      {chips.map((chip) => (
        <li key={chip} className="rounded-full bg-bg-primary border border-border-subtle px-3 py-1 text-xs text-text-primary">
          {chip}
        </li>
      ))}
    </ul>
  );
}

function FinderResultCard({ item, suggestedSize, onAddToCart }) {
  const { product } = item;
  const defaultSize =
    suggestedSize && product.availableSizes.includes(suggestedSize)
      ? suggestedSize
      : product.availableSizes[0];
  const [size, setSize] = useState(defaultSize);

  return (
    <article className="flex gap-4 rounded-3xl bg-bg-surface border border-border-subtle p-4">
      <Link to={`/produk/${item.productId}`} className="shrink-0">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-32 w-24 rounded-2xl object-cover"
        />
      </Link>
      <div className="min-w-0 flex-1 space-y-2">
        <div>
          <h3 className="text-sm font-medium text-text-primary">{product.name}</h3>
          <p className="text-xs text-text-secondary">
            {product.motif} · {formatRupiah(product.price)}
          </p>
        </div>
        <p className="text-sm text-text-primary">
          <span className="font-medium">Kenapa cocok:</span> {item.reason}
        </p>
        {suggestedSize && item.suggestedSizeInStock === false && (
          <p className="text-xs text-amber-700">Ukuran {suggestedSize} sedang habis untuk produk ini.</p>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <label className="sr-only" htmlFor={`size-${item.productId}`}>
            Ukuran
          </label>
          <select
            id={`size-${item.productId}`}
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="h-10 rounded-full border border-border-subtle bg-bg-primary px-3 text-xs"
          >
            {product.availableSizes.map((option) => (
              <option key={option} value={option}>
                Ukuran {option}
                {option === suggestedSize ? ' (disarankan)' : ''}
              </option>
            ))}
          </select>
          {/* hasil AI gak masuk keranjang sendiri, pelanggan yang klik */}
          <button
            type="button"
            onClick={() => onAddToCart({ variantId: item.productId, size, quantity: 1 })}
            className="h-10 rounded-full bg-brand-primary px-4 text-xs font-medium text-white hover:bg-brand-primary-hover"
          >
            Tambah ke keranjang
          </button>
          <Link
            to={`/produk/${item.productId}`}
            className="h-10 inline-flex items-center rounded-full border border-border-subtle px-4 text-xs font-medium text-text-primary hover:border-brand-primary"
          >
            Lihat detail
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function AiProductFinder({ isLoggedIn, onRequestLogin, onAddToCart }) {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = message.trim();
    if (text.length < 5) {
      setError('Ceritakan kebutuhanmu minimal 5 karakter.');
      return;
    }
    // endpoint AI cuma untuk akun yang login
    if (!isLoggedIn) {
      onRequestLogin();
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      setResult(await findProductsWithAi(text));
    } catch (err) {
      setResult(null);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="cari-dengan-ai"
      className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-14"
    >
      <div className="rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Asisten belanja AI
          </p>
          <h2 className="font-display text-3xl text-text-primary">
            Temukan produk yang sesuai dengan dirimu
          </h2>
          <p className="text-sm text-text-secondary">
            Tulis tinggi, berat badan, dan suasana yang kamu inginkan. Kami carikan batik dan
            ukurannya.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <label htmlFor="ai-finder" className="sr-only">
            Temukan produk yang sesuai dengan dirimu
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-text-secondary" aria-hidden="true" />
              <textarea
                id="ai-finder"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={MAX_MESSAGE}
                rows={2}
                placeholder="Temukan produk yang sesuai dengan dirimu. Contoh: tinggiku 158 cm, berat 52 kg, butuh batik yang adem dan kalem buat ke kantor"
                className="w-full rounded-2xl border border-border-subtle bg-bg-primary pl-11 pr-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="h-12 sm:self-start inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-6 text-xs font-medium text-white hover:bg-brand-primary-hover disabled:opacity-60"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              )}
              {isLoading ? 'Mencari...' : 'Cari dengan AI'}
            </button>
          </div>
          <p className="text-xs text-text-secondary">
            {isLoggedIn
              ? 'Data ukuran badanmu hanya dipakai untuk pencarian ini dan tidak disimpan.'
              : 'Masuk dulu untuk memakai asisten AI. Data ukuran badanmu tidak disimpan.'}
          </p>
        </form>

        {error && (
          <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {result && (
          <div className="space-y-4" aria-live="polite">
            {result.profile && <ProfileChips profile={result.profile} />}

            <div className="rounded-2xl bg-bg-primary border border-border-subtle px-4 py-3">
              {result.size ? (
                <p className="text-sm text-text-primary">
                  Ukuran yang disarankan: <strong>{result.size.size}</strong>
                  <span className="block text-xs text-text-secondary">
                    {result.size.note} Tabel ukuran umum, jadi tetap cek detail produk.
                  </span>
                </p>
              ) : (
                <p className="text-sm text-text-secondary">
                  Sebutkan tinggi dan berat badanmu supaya kami bisa menyarankan ukuran.
                </p>
              )}
            </div>

            {result.items.length === 0 ? (
              <p role="status" className="text-sm text-text-secondary">
                Belum ada produk yang cocok. Coba ceritakan kebutuhanmu dengan kata lain.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {result.items.map((item) => (
                  <FinderResultCard
                    key={item.productId}
                    item={item}
                    suggestedSize={result.size?.size}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
            <p className="text-xs text-text-secondary">
              Rekomendasi dibuat AI dan bisa keliru. Cek detail produk sebelum membeli.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
