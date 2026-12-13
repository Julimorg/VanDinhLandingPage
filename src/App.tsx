import './App.css';

import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import MainLayout from '@/components/layout/MainLayout';
import { ROUTES } from '@/constant/routes';

const HomePage = lazy(() => import('@/pages/HomePage/HomePage'));
const PiggyHomePage = lazy(() => import('@/pages/PiggyHomePage/PiggyHomePage'));
const ProductPage = lazy(() => import('@/pages/ProductPage/ProductPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage/ProductDetailPage'));
const ColorPage = lazy(() => import('@/pages/ColorPage/ColorPage'));
const AboutUsPage = lazy(() => import('@/pages/AboutUsPage/AboutUsPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage/ContactPage'));
const PigTrialPage = lazy(() => import('@/pages/PigTrialPage/PigTrialPage'));
const CatalogPage = lazy(() => import('@/pages/CatalogPage/CatalogPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'));

// Warm the route chunks (not the heavy 3D one) once the browser is idle.
if (typeof window !== 'undefined') {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback;
  const warm = () => {
    void import('@/pages/ProductPage/ProductPage');
    void import('@/pages/ProductDetailPage/ProductDetailPage');
    void import('@/pages/AboutUsPage/AboutUsPage');
    void import('@/pages/ContactPage/ContactPage');
  };
  if (idle) idle(warm);
  else setTimeout(warm, 2000);
}

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center text-sm tracking-widest text-neutral-500 uppercase">
          Đang tải...
        </div>
      }
    >
      <Routes>
        {/* Phiên bản chính: sơn nước + vật tư công trình */}
        <Route element={<MainLayout edition="main" />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.products} element={<ProductPage />} />
          <Route path={ROUTES.productDetail()} element={<ProductDetailPage />} />
          <Route path={ROUTES.brand()} element={<CatalogPage />} />
          <Route path={ROUTES.colors} element={<ColorPage />} />
          <Route path={ROUTES.about} element={<AboutUsPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
        </Route>
        {/* Phiên bản heo đất */}
        <Route element={<MainLayout edition="piggy" />}>
          <Route path={ROUTES.piggyHome} element={<PiggyHomePage />} />
          <Route path={ROUTES.piggyProducts} element={<ProductPage />} />
          <Route path={ROUTES.piggyProductDetail()} element={<ProductDetailPage />} />
          <Route path={ROUTES.piggyCatalog} element={<CatalogPage piggy />} />
          <Route path={ROUTES.piggyTrial} element={<PigTrialPage />} />
          <Route path={ROUTES.piggyContact} element={<ContactPage />} />
        </Route>
        <Route element={<MainLayout edition="main" />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
