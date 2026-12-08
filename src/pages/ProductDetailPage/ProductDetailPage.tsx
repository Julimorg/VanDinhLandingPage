import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Button from '@mui/material/Button';
import { Link, useParams } from 'react-router-dom';

import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { getProduct, getRelatedProducts } from '@/data/products';
import { useEdition } from '@/hooks/useEdition';
import Seo from '@/seo/Seo';

import ProductGallery from './components/ProductGallery';
import ProductInfo from './components/ProductInfo';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { routes } = useEdition();
  const product = id ? getProduct(id) : undefined;

  if (!product) {
    return (
      <section className="container-x grid min-h-[70vh] place-items-center pt-32 text-center">
        <div>
          <h1 className="text-4xl font-bold">Không tìm thấy sản phẩm</h1>
          <Button
            component={Link}
            to={routes.products}
            sx={{ mt: 3 }}
            variant="contained"
            startIcon={<ArrowBackIcon />}
          >
            Về danh sách
          </Button>
        </div>
      </section>
    );
  }

  const related = getRelatedProducts(product);
  return (
    <>
      <Seo title={product.name} description={product.short} />
      <section className="container-x pt-28 pb-16 md:pt-36 md:pb-24">
        <Link
          to={routes.products}
          className="text-ink mb-6 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
        >
          <ArrowBackIcon fontSize="small" /> Tất cả sản phẩm
        </Link>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <ProductGallery key={product.id} product={product} />
          </Reveal>
          <Reveal variant="right">
            <ProductInfo product={product} />
          </Reveal>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-cream py-16 md:py-24">
          <div className="container-x">
            <SectionHeading title="Sản phẩm" highlight="liên quan" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 100}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
