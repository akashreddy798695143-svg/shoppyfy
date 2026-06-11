import { products } from '../data/products';
import { HeroCarousel } from '../components/HeroCarousel';
import { CategorySection } from '../components/home/CategorySection';
import { ProductGridSection } from '../components/home/ProductGridSection';
import { Zap } from 'lucide-react';

export const HomePage = () => {
    const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <HeroCarousel />
      
      <div className="p-10 max-w-7xl mx-auto">
        <CategorySection categories={categories} />
        
        <ProductGridSection title="Trending Products" icon={Zap} products={products.slice(0,3)} />
      </div>
    </div>
  );
};
