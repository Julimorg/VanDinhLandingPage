import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/seo/Seo';

import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Liên hệ"
        description="Liên hệ cửa hàng sơn để được tư vấn và báo giá sơn nhà, vật tư xây dựng, nguyên liệu vẽ heo đất."
      />
      <PageHero
        title="Liên hệ"
        description="Nhận tư vấn và báo giá nhanh trong ngày."
        crumbs={[{ label: 'Liên hệ' }]}
      />
      <section className="container-x grid gap-10 py-12 md:py-20 lg:grid-cols-5">
        <Reveal variant="left" className="lg:col-span-2">
          <ContactInfo />
        </Reveal>
        <Reveal variant="right" className="lg:col-span-3">
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
