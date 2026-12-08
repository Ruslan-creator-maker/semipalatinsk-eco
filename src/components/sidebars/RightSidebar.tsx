import { BarChart3, BookOpen, Box, ListChecks, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Zone } from '../../types';
import { problemsForZone, sourceIdsForZone } from '../../data/scientific';
import { useAppStore } from '../../store/useAppStore';
import { useT } from '../../i18n';
import { WarnBadge } from '../ui/Badge';
import ProblemCard from '../ecology/ProblemCard';

export default function RightSidebar({ zone }: { zone: Zone }) {
  const t = useT();
  const { lang, clearZone, open3D, openEco, openSources, openPlan } = useAppStore();
  const [lng, lat] = zone.coordinates;
  const { zone: zoneProblems, general } = problemsForZone(zone.id);
  const sourceIds = Array.from(new Set([...zone.sources, ...sourceIdsForZone(zone.id)]));
  return (
    <motion.aside
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="panel absolute inset-x-0 bottom-0 z-20 flex max-h-[55vh] flex-col md:inset-x-auto md:bottom-10 md:right-3 md:top-3 md:max-h-none md:w-96"
    >
      <div className="flex items-start justify-between gap-2 border-b border-line px-4 py-3">
        <div>
          <div className="text-base font-semibold">{zone.name[lang]}</div>
          <div className="mt-1 font-mono text-[11px] text-muted">{lat.toFixed(3)}° N, {lng.toFixed(3)}° E</div>
        </div>
        <button className="text-muted hover:text-fg" onClick={clearZone} aria-label={t('right.close')}>
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-3 text-xs leading-relaxed">
        {zone.coordinatesStatus !== 'verified' && (
          <section className="space-y-1">
            <WarnBadge>COORDS UNVERIFIED</WarnBadge>
            <p className="text-muted">{t('right.coordsNote')}</p>
          </section>
        )}

        <section><p>{zone.description[lang]}</p></section>

        <section>
          <div className="label mb-1">{t('right.history')}</div>
          <p className="text-muted">{zone.historicalContext[lang]}</p>
        </section>

        <section>
          <div className="label mb-1">{t('right.issues')}</div>
          {zoneProblems.length === 0 ? (
            <p className="text-muted">{t('right.issuesNone')}</p>
          ) : (
            <>
              <div className="mb-1 text-[11px] font-semibold">{t('right.zoneProblems')}</div>
              <ul className="space-y-2">{zoneProblems.map((p) => <ProblemCard key={p.id} p={p} />)}</ul>
            </>
          )}
          <details className="mt-3">
            <summary className="cursor-pointer text-[11px] font-semibold text-accent">{t('right.generalProblems')} ({general.length})</summary>
            <ul className="mt-2 space-y-2">{general.map((p) => <ProblemCard key={p.id} p={p} />)}</ul>
          </details>
        </section>

        <section>
          <div className="label mb-1">{t('right.directions')}</div>
          <ul className="list-inside list-disc space-y-0.5 text-muted">
            {zone.researchDirections.map((d, i) => <li key={i}>{d[lang]}</li>)}
          </ul>
          <p className="mt-1 text-[11px] text-amber">{t('right.directionsNote')}</p>
        </section>

      </div>

      <div className="space-y-2 border-t border-line p-3">
        <button className="btn btn-primary w-full py-2" onClick={() => openPlan(zone.id)}>
          <ListChecks size={14} /> {lang === 'ru' ? 'ПЛАН ИЗМЕНЕНИЙ' : 'CHANGE PLAN'}
        </button>
        <button className="btn w-full py-2" onClick={() => openSources(sourceIds)}>
          <BookOpen size={14} /> {t('right.sources')} ({sourceIds.length})
        </button>
        <button className="btn w-full py-2" onClick={() => openEco(zone.id)}>
          <BarChart3 size={14} /> {t('right.analysis')}
        </button>
        <button className="btn btn-primary w-full py-2" onClick={() => open3D(zone.id)}>
          <Box size={14} /> {t('right.explore')}
        </button>
      </div>
    </motion.aside>
  );
}
