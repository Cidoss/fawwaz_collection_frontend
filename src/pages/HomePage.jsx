import { useEffect, useState } from 'react';
import { INITIAL_CATALOG } from '../data/Catalog';
import { HOME_CATEGORIES } from '../data/categories';
import { fetchCustomerReviews, fetchProducts } from '../service/api';
import { PageError, PageLoading } from '../components/PageAsyncState';
import HomeHero from '../components/home/HomeHero';
import TrustBar from '../components/home/TrustBar';
import RecomendationSection from '../components/RecomendationSection';
import CategoryTiles from '../components/home/categoryTiles';
import StoreSpotLight from '../components/home/StoreSpotLight';
import CustomerReviews from '../components/home/CustomerReviews';

export default function HomePage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHomeData = async () => {
    setIsLoading(true);
    setError('');
    try {
      const [productList, reviewList] = await Promise.all([
        fetchProducts(catalog),
        fetchCustomerReviews(),
      ]);
      setProducts(productList);
      setReviews(reviewList);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat memuat beranda.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, [catalog]);

  if (isLoading) return <PageLoading message="Memuat Rekomendasi & Ulasan..." />;
  if (error) return <PageError error={error} onRetry={loadHomeData} />;

  const recommendedProducts = products.filter((item) => item.isRecommended);

  return (
    <div>
      <HomeHero />
      <TrustBar />

      <RecomendationSection
        products={recommendedProducts.length > 0 ? recommendedProducts : products}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        layout="carousel"
      />

      <CategoryTiles categories={HOME_CATEGORIES} />
      <StoreSpotLight />
      <CustomerReviews reviews={reviews} />
    </div>
  );
}