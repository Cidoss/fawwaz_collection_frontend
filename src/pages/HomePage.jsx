import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { HOME_CATEGORIES } from '../data/categories';
import { fetchBatikReferences, fetchProducts } from '../service/api';
import { PageError, PageLoading } from '../components/PageAsyncState';
import HomeHero from '../components/home/HomeHero';
import TrustBar from '../components/home/TrustBar';
import RecomendationSection from '../components/RecomendationSection';
import CategoryTiles from '../components/home/categoryTiles';
import StoreSpotLight from '../components/home/StoreSpotLight';
import BatikReferences from '../components/home/BatikReferences';
import AiProductFinder from '../components/home/AiProductFinder';

export default function HomePage({
  favoriteIds = [],
  onToggleFavorite = () => {},
  isLoggedIn = false,
  onRequestLogin = () => {},
  onAddToCart = () => {},
}) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [references, setReferences] = useState([]);
  const [referenceStatus, setReferenceStatus] = useState('loading');
  const [referenceError, setReferenceError] = useState('');
  const [referenceAttempt, setReferenceAttempt] = useState(0);

  const loadHomeData = useCallback(async () => {
    try {
      const productList = await fetchProducts();
      setProducts(productList);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat memuat beranda.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const retryHomeData = () => {
    setIsLoading(true);
    setError('');
    loadHomeData();
  };

  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadReferences() {
      try {
        const result = await fetchBatikReferences(controller.signal);
        if (!isActive || controller.signal.aborted) return;
        setReferences(result);
        setReferenceStatus('success');
      } catch (requestFailure) {
        if (!isActive || controller.signal.aborted) return;
        const requestError =
          requestFailure instanceof Error && requestFailure.message
            ? requestFailure.message
            : 'Referensi Wikipedia Indonesia tidak dapat dimuat.';
        setReferenceError(requestError);
        setReferenceStatus('error');
      }
    }

    loadReferences();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [referenceAttempt]);

  const retryReferences = () => {
    setReferenceError('');
    setReferenceStatus('loading');
    setReferenceAttempt((current) => current + 1);
  };

  if (error) return <PageError error={error} onRetry={retryHomeData} />;
  if (isLoading || referenceStatus === 'loading') {
    return <PageLoading message="Memuat katalog dan referensi batik..." />;
  }

  const recommendedProducts = products.filter((item) => item.isRecommended);

  return (
    <div>
      {referenceStatus === 'error' && (
        <div
          role="alert"
          className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] pt-5"
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">
                Referensi Wikipedia Indonesia gagal dimuat.
              </p>
              <p className="mt-1 text-sm text-text-secondary">{referenceError}</p>
            </div>
            <button
              type="button"
              onClick={retryReferences}
              className="h-11 shrink-0 rounded-full bg-brand-primary px-5 text-xs font-medium text-white hover:bg-brand-primary-hover"
            >
              <RefreshCw className="mr-2 inline h-4 w-4" aria-hidden="true" />
              Coba Lagi
            </button>
          </div>
        </div>
      )}

      <HomeHero />
      <TrustBar />

      <AiProductFinder
        isLoggedIn={isLoggedIn}
        onRequestLogin={onRequestLogin}
        onAddToCart={onAddToCart}
      />

      <RecomendationSection
        products={recommendedProducts.length > 0 ? recommendedProducts : products}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        layout="carousel"
      />

      <CategoryTiles categories={HOME_CATEGORIES} />
      {referenceStatus === 'success' && (
        <BatikReferences articles={references} onRetry={retryReferences} />
      )}
      <StoreSpotLight />
    </div>
  );
}