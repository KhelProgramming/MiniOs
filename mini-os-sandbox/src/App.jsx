import { lazy, Suspense } from 'react';
import DesktopView from './features/desktop/DesktopView';

const PortfolioView = lazy(() => import('./features/projects/PortfolioView'));

export default function App() {
  if (new URLSearchParams(window.location.search).get('view') === 'portfolio') {
    return (
      <Suspense fallback={<p role="status">Loading selected work…</p>}>
        <PortfolioView />
      </Suspense>
    );
  }

  return <DesktopView />;
}
