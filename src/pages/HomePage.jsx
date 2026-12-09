import { INITIAL_CATALOG } from '../data/Catalog';
import HomeHero from '../component/home/HomeHero';
import TrustBar from '../component/home/TrustBar';
import CategoryTiles from '../component/home/CategoryTiles';
import StoreSpotlight from '../component/home/StoreSpotlight';
import RecomendationSection from '../component/RecomendationSection';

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