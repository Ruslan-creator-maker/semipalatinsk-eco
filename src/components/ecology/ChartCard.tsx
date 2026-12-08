import type { ReactNode } from 'react';
import type { LText } from '../../types';
import type { EvidenceType } from '../../types/scientific';
import { useAppStore } from '../../store/useAppStore';
import EvidenceBadge from '../ui/EvidenceBadge';
import { SourceLinks, VerificationNote } from '../ui/SourceLink';

interface Props {
  title: LText;
  scope: LText;
  period: LText;
  evidence: EvidenceType;
  sourceIds: string[];
  children: ReactNode;
  note?: LText;
}

export default function ChartCard({ title, scope, period, evidence, sourceIds, children, note }: Props) {
  const lang = useAppStore((s) => s.lang);
  return (
    <section className="rounded border border-line bg-ink-800/50 p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-sm font-semibold">{title[lang]}</h3>
        <EvidenceBadge type={evidence} />
      </div>
      <dl className="mt-1.5 grid grid-cols-[auto,1fr] gap-x-2 gap-y-0.5 text-[11px]">
        <dt className="text-muted">{lang === 'ru' ? 'Охват' : 'Scope'}</dt>
        <dd>{scope[lang]}</dd>
        <dt className="text-muted">{lang === 'ru' ? 'Период' : 'Period'}</dt>
        <dd>{period[lang]}</dd>
      </dl>
      <div className="mt-3">{children}</div>
      {note && <p className="mt-2 text-[11px] leading-relaxed text-muted">{note[lang]}</p>}
      <div className="mt-3 space-y-1.5">
        <SourceLinks ids={sourceIds} />
        <VerificationNote ids={sourceIds} lang={lang} />
      </div>
    </section>
  );
}
