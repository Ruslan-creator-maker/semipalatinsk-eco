import { ZONE_PLANS } from '../../data/restoration/zonePlans';
import { problemsForZone } from '../../data/scientific';
import { useAppStore } from '../../store/useAppStore';
import EvidenceBadge from '../ui/EvidenceBadge';

export default function ZonePlanContent({ zoneId }: { zoneId: string }) {
  const lang = useAppStore((s) => s.lang);
  const ru = lang === 'ru';
  const plan = ZONE_PLANS[zoneId];
  const { zone: problems } = problemsForZone(zoneId);
  if (!plan) return null;
  return (
    <div className="space-y-4 text-xs leading-relaxed">
      <section>
        <div className="label mb-1.5">{ru ? 'Что есть сейчас (по исследованиям)' : 'Situation now (from research)'}</div>
        <ul className="space-y-1.5">
          {problems.map((p) => (
            <li key={p.id} className="flex items-start justify-between gap-2 rounded border border-line bg-ink-800/60 px-2.5 py-1.5">
              <span>{p.title[lang]}</span>
              <EvidenceBadge type={p.evidenceStatus} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <div className="mb-1.5 flex items-center justify-between gap-2"><span className="label">{ru ? 'Что мы изменим' : 'What we change'}</span><EvidenceBadge type="conceptual-projection" /></div>
        <ol className="space-y-1.5">
          {plan.changes.map((c, i) => (
            <li key={i} className="flex gap-2"><span className="font-mono text-muted">{i + 1}</span><span>{c[lang]}</span></li>
          ))}
        </ol>
      </section>
      <section>
        <div className="mb-1.5 flex items-center justify-between gap-2"><span className="label">{ru ? 'Что станет лучше (ожидаемо)' : 'What gets better (expected)'}</span><EvidenceBadge type="conceptual-projection" /></div>
        <ul className="list-inside list-disc space-y-1.5 text-restored">
          {plan.results.map((r, i) => <li key={i}><span className="text-fg">{r[lang]}</span></li>)}
        </ul>
      </section>
      <p className="rounded border border-amber/40 bg-amber/5 p-2 text-[11px] text-amber">
        {ru
          ? 'Учебный сценарий. Это идея проекта, а не результат обследования и не предложение реальных работ. Он не означает, что территория безопасна.'
          : 'Educational scenario. This is a project idea, not a survey result or a proposal for real works. It does not mean the area is safe.'}
      </p>
    </div>
  );
}
