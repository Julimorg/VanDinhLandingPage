import CTASection from '@/components/CTASection';
import Seo from '@/seo/Seo';

import BrandGrid from './components/BrandGrid';
import BrandMarquee from './components/BrandMarquee';
import CategoryShowcase from './components/CategoryShowcase';
import FeaturedProducts from './components/FeaturedProducts';
import HeroSection from './components/HeroSection';
import OrderSteps from './components/OrderSteps';
import PiggyTeaser from './components/PiggyTeaser';
import PuttyBrands from './components/PuttyBrands';
import StatsSection from './components/StatsSection';
import WhyUsSection from './components/WhyUsSection';

export default function HomePage() {
  return (
    <>
      <Seo />
      <HeroSection />
      <BrandMarquee />
      <BrandGrid />
      <div className="defer-render">
        <PuttyBrands />
      </div>
      <div className="defer-render">
        <CategoryShowcase />
      </div>
      <div className="defer-render">
        <FeaturedProducts />
      </div>
      <div className="defer-render">
        <WhyUsSection />
      </div>
      <div className="defer-render">
        <StatsSection />
      </div>
      <div className="defer-render">
        <OrderSteps />
      </div>
      <div className="defer-render">
        <PiggyTeaser />
      </div>
      <CTASection />
    </>
  );
}
