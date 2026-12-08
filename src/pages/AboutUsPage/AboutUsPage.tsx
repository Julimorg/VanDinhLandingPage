import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import StatsSection from '@/pages/HomePage/components/StatsSection';
import Seo from '@/seo/Seo';

import BusinessLines from './components/BusinessLines';
import StorySection from './components/StorySection';
import VisitUs from './components/VisitUs';

export default function AboutUsPage() {
  return (
    <>
      <Seo
        title="Giới thiệu"
        description="Giới thiệu cửa hàng sơn: nhà phân phối sơn nhà, vật tư xây dựng và nguyên liệu vẽ heo đất."
      />
      <PageHero
        title="Về cửa hàng sơn"
        description="Nhà phân phối sơn nhà, vật tư xây dựng và nguyên liệu vẽ heo đất."
        crumbs={[{ label: 'Giới thiệu' }]}
      />
      <StorySection />
      <StatsSection />
      <BusinessLines />
      <VisitUs />
      <CTASection />
    </>
  );
}
