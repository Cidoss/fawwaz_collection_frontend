import { INITIAL_CATALOG } from '../data/Catalog';
import HomeHero from '../components/home/HomeHero';
import TrustBar from '../components/home/TrustBar';
import CategoryTiles from '../components/home/categoryTiles';
import StoreSpotlight from '../components/home/StoreSpotLight';
import RecomendationSection from '../components/RecomendationSection';

export default function HomePage({
  catalog = INITIAL_CATALOG,
  favoriteIds = [],
  onToggleFavorite = () => {},
}) {
  const recommended = catalog.filter((item) => item.isRecommended);

  return (
    <div>
      <HomeHero />
      <TrustBar />
      <RecomendationSection
        products={recommended.length > 0 ? recommended : catalog}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        layout="carousel"
      />
      <CategoryTiles />
      <StoreSpotlight />
    </div>
  );
}