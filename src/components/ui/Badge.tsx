import type { Confidence } from '../../types';
import { useT } from '../../i18n';

const styles: Record<Confidence, string> = {
  verified: 'text-restored border-restored/40 bg-restored/10',
  estimated: 'text-amber border-amber/40 bg-amber/10',
  conceptual: 'text-accent border-accent/40 bg-accent/10',
  unavailable: 'text-muted border-line bg-ink-800',
};

export function ConfidenceBadge({ level }: { level: Confidence }) {
  const t = useT();
  return (
    <span className={`inline-block rounded border px-1.5 py-0.5 text-[9px] font-semibold tracking-wider ${styles[level]}`}>
      {t(`conf.${level}`)}
    </span>
  );
}

export function WarnBadge({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded border border-amber/40 bg-amber/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-amber">{children}</span>;
}
