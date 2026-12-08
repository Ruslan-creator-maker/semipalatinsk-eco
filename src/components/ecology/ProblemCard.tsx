import type { ConfirmedProblem } from '../../types/scientific';
import { useAppStore } from '../../store/useAppStore';
import EvidenceBadge from '../ui/EvidenceBadge';
import { SourceLinks } from '../ui/SourceLink';

export default function ProblemCard({ p }: { p: ConfirmedProblem }) {
  const lang = useAppStore((s) => s.lang);
  return (
    <li className="rounded border border-line bg-ink-800/60 p-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="font-medium leading-snug">{p.title[lang]}</div>
      </div>
      <p className="mt-1 text-muted">{p.explanation[lang]}</p>
      <dl className="mt-1.5 grid grid-cols-[auto,1fr] gap-x-2 text-[11px]">
        <dt className="text-muted">{lang === 'ru' ? 'Место' : 'Location'}</dt><dd>{p.location[lang]}</dd>
        <dt className="text-muted">{lang === 'ru' ? 'Год' : 'Year'}</dt><dd>{p.year}</dd>
      </dl>
      <div className="mt-1.5"><EvidenceBadge type={p.evidenceStatus} /></div>
      <div className="mt-1.5"><SourceLinks ids={p.sourceIds} /></div>
    </li>
  );
}
