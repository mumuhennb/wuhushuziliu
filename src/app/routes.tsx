import { Suspense, lazy, type ComponentType } from 'react';
import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';

const HomePage = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const ProductsPage = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const SolutionsPage = lazy(() => import('./pages/Solutions').then((m) => ({ default: m.Solutions })));
const AboutPage = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const ContactPage = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFoundPage = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function withSuspense(Component: ComponentType) {
  return function WrappedPage() {
    return (
      <Suspense fallback={<div className="px-6 py-16 text-center text-sm text-gray-500">页面加载中...</div>}>
        <Component />
      </Suspense>
    );
  };
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: withSuspense(HomePage) },
      { path: 'products', Component: withSuspense(ProductsPage) },
      { path: 'solutions', Component: withSuspense(SolutionsPage) },
      { path: 'about', Component: withSuspense(AboutPage) },
      { path: 'contact', Component: withSuspense(ContactPage) },
      { path: '*', Component: withSuspense(NotFoundPage) },
    ],
  },
]);
