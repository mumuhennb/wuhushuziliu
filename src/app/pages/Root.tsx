import { Outlet } from 'react-router';
import { Navigation } from '../components/Navigation';
import { PageFooter } from '../components/PageFooter';
import { SeoHead } from '../seo/SeoHead';

export function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead />
      <Navigation />
      <main className="flex-1 pt-16 sm:pt-20">
        <Outlet />
      </main>
      <PageFooter />
    </div>
  );
}
