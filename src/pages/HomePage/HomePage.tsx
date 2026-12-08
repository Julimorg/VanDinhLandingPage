import CTASection from '@/components/CTASection';
import Seo from '@/seo/Seo';

import CategoryShowcase from './components/CategoryShowcase';
import FeaturedProducts from './components/FeaturedProducts';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import OrderSteps from './components/OrderSteps';
import StatsSection from './components/StatsSection';
import WhyUsSection from './components/WhyUsSection';

export default function HomePage() {
  return (
    <>
      <Seo />
      <HeroSection />
      <MarqueeStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <WhyUsSection />
      <StatsSection />
      <OrderSteps />
      <CTASection />
    </>
  );
}
