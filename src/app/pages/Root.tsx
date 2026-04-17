import { Outlet } from 'react-router';
import { Navigation } from '../components/Navigation';
import { PageFooter } from '../components/PageFooter';

export function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 pt-16 sm:pt-20">
        <Outlet />
      </main>
      <PageFooter />
    </div>
  );
}
