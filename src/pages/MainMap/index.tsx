import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import MapView from '../../components/map/MapView';
import EcologyPanel from '../../components/ecology/EcologyPanel';
import ChangePlanPanel from '../../components/plan/ChangePlanPanel';
import LeftSidebar from '../../components/sidebars/LeftSidebar';
import RightSidebar from '../../components/sidebars/RightSidebar';
import { useAppStore } from '../../store/useAppStore';
import { zoneById } from '../../data/zones';
import { useT } from '../../i18n';

const HINT_KEY = 'sem-hint-seen';

export default function MainMap() {
  const t = useT();
  const { selectedZoneId, leftOpen, setLeftOpen, presentation, setPresentation } = useAppStore();
  const zone = zoneById(selectedZoneId);
  const [hint, setHint] = useState(() => {
    try { return localStorage.getItem(HINT_KEY) !== '1'; } catch { return true; }
  });
  const closeHint = () => {
    setHint(false);
    try { localStorage.setItem(HINT_KEY, '1'); } catch { /* ignore */ }
  };

  return (
    <div className="relative h-full overflow-hidden">
      <MapView />

      <AnimatePresence>{leftOpen && !presentation && <LeftSidebar key="left" />}</AnimatePresence>
      {!leftOpen && !presentation && (
        <button className="btn absolute left-3 top-3 z-20" onClick={() => setLeftOpen(true)}>
          <ChevronRight size={14} /> {t('left.open')}
        </button>
      )}

      <AnimatePresence>{zone && !presentation && <RightSidebar key={zone.id} zone={zone} />}</AnimatePresence>

      <EcologyPanel />
      <ChangePlanPanel />

      {presentation && (
        <button className="btn absolute left-3 top-3 z-30" onClick={() => setPresentation(false)}>
          <X size={14} /> {t('present.exit')}
        </button>
      )}

      {hint && !presentation && (
        <div className="panel absolute bottom-12 left-1/2 z-30 w-[min(92vw,26rem)] -translate-x-1/2 p-3 text-xs">
          <div className="label mb-1">{t('hint.title')}</div>
          <p className="text-muted">{t('hint.body')}</p>
          <button className="btn btn-primary mt-2" onClick={closeHint}>{t('hint.ok')}</button>
        </div>
      )}
    </div>
  );
}
