import CTASection from '@/components/CTASection';
import Seo from '@/seo/Seo';

import PiggyCategories from './components/PiggyCategories';
import PiggyFeatured from './components/PiggyFeatured';
import PiggyHero from './components/PiggyHero';
import PiggyWorkflow from './components/PiggyWorkflow';

export default function PiggyHomePage() {
  return (
    <>
      <Seo
        title="Vật tư vẽ heo đất"
        description="Nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm và dụng cụ vẽ heo đất."
      />
      <PiggyHero />
      <div className="defer-render">
        <PiggyCategories />
      </div>
      <div className="defer-render">
        <PiggyFeatured />
      </div>
      <div className="defer-render">
        <PiggyWorkflow />
      </div>
      <CTASection />
    </>
  );
}
