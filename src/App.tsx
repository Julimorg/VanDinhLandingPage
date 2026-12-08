import './App.css';

import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import MainLayout from '@/components/layout/MainLayout';
import { ROUTES } from '@/constant/routes';

const HomePage = lazy(() => import('@/pages/HomePage/HomePage'));
const ProductPage = lazy(() => import('@/pages/ProductPage/ProductPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage/ProductDetailPage'));
const AboutUsPage = lazy(() => import('@/pages/AboutUsPage/AboutUsPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'));

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="text-brand-600 grid min-h-screen place-items-center">Đang tải...</div>
      }
    >
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.products} element={<ProductPage />} />
          <Route path={ROUTES.productDetail()} element={<ProductDetailPage />} />
          <Route path={ROUTES.about} element={<AboutUsPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
