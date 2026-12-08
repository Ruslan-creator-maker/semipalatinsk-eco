import { Suspense, lazy } from 'react';
import { useAppStore } from './store/useAppStore';
import TopNav from './components/layout/TopNav';
import MainMap from './pages/MainMap';
import SourcesModal from './components/ui/SourcesModal';
import Research from './pages/Research';
import Restoration from './pages/Restoration';
import About from './pages/About';

// three.js и R3F грузятся только при открытии 3D-режима
const Terrain3DView = lazy(() => import('./components/terrain/Terrain3DView'));

export default function App() {
  const section = useAppStore((s) => s.section);
  const presentation = useAppStore((s) => s.presentation);
  const view3DZoneId = useAppStore((s) => s.view3DZoneId);
  return (
    <div className="flex h-full flex-col">
      {!presentation && <TopNav />}
      <main className="relative min-h-0 flex-1">
        {/* Карта остаётся смонтированной, чтобы не пересоздавать WebGL-контекст */}
        <div className={section === 'map' ? 'h-full' : 'hidden'}><MainMap /></div>
        {section === 'research' && <Research />}
        {section === 'restoration' && <Restoration />}
        {section === 'about' && <About />}
      </main>
      <SourcesModal />
      {view3DZoneId && (
        <Suspense fallback={<div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950 text-sm text-muted">3D…</div>}>
          <Terrain3DView />
        </Suspense>
      )}
    </div>
  );
}
