import { ChevronLeft, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { ZONES } from '../../data/zones';
import { evidenceTypesForZone, findingsCount } from '../../data/scientific';
import { useAppStore } from '../../store/useAppStore';
import { useT } from '../../i18n';
import { WarnBadge } from '../ui/Badge';
import EvidenceBadge from '../ui/EvidenceBadge';

export default function LeftSidebar() {
  const t = useT();
  const { lang, selectedZoneId, focusZone, setLeftOpen } = useAppStore();
  return (
    <motion.aside
      initial={{ x: -340, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -340, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="panel absolute bottom-0 left-0 top-0 z-20 flex w-80 max-w-[85vw] flex-col rounded-none border-y-0 border-l-0"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="label">{t('left.title')}</span>
        <button className="text-muted hover:text-fg" onClick={() => setLeftOpen(false)} aria-label="Collapse">
          <ChevronLeft size={16} />
        </button>
      </div>
      <ul className="flex-1 space-y-2 overflow-y-auto p-3">
        {ZONES.map((z) => {
          const active = z.id === selectedZoneId;
          const n = findingsCount(z.id);
          return (
            <li key={z.id} className={`rounded border p-3 transition-colors ${active ? 'border-accent/60 bg-accent/10' : 'border-line bg-ink-800/60'}`}>
              <div className="text-sm font-semibold">{z.name[lang]}</div>
              <p className="mt-1 text-xs leading-relaxed text-muted">{z.description[lang]}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {evidenceTypesForZone(z.id).map((e) => <EvidenceBadge key={e} type={e} />)}
                {z.coordinatesStatus !== 'verified' && <WarnBadge>COORDS UNVERIFIED</WarnBadge>}
              </div>
              <p className="mt-2 text-[11px] text-muted">
                {n > 0 ? `${t('left.findings')}: ${n}` : t('left.noFindings')}
              </p>
              <button className="btn mt-2 w-full" onClick={() => focusZone(z.id)}>
                <MapPin size={13} /> {t('left.goto')}
              </button>
            </li>
          );
        })}
      </ul>
    </motion.aside>
  );
}
