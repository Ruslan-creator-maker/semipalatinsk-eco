import type { EvidenceType } from '../../types/scientific';
import type { LText } from '../../types';
import { useAppStore } from '../../store/useAppStore';

const STYLES: Record<EvidenceType, string> = {
  'verified-measurement': 'text-restored border-restored/40 bg-restored/10',
  'satellite-derived': 'text-accent border-accent/40 bg-accent/10',
  'official-monitoring': 'text-fg border-fg/30 bg-fg/10',
  'research-finding': 'text-amber border-amber/40 bg-amber/10',
  'conceptual-projection': 'text-purple-300 border-purple-300/40 bg-purple-300/10',
  'data-not-available': 'text-muted border-line bg-ink-800',
};

export const EVIDENCE_LABELS: Record<EvidenceType, LText> = {
  'verified-measurement': { ru: 'ИЗМЕРЕНИЕ ИЗ ПУБЛИКАЦИИ', en: 'VERIFIED MEASUREMENT' },
  'satellite-derived': { ru: 'СПУТНИКОВЫЙ ИНДИКАТОР', en: 'SATELLITE-DERIVED INDICATOR' },
  'official-monitoring': { ru: 'ОФИЦИАЛЬНЫЙ МОНИТОРИНГ', en: 'OFFICIAL MONITORING' },
  'research-finding': { ru: 'РЕЗУЛЬТАТ ИССЛЕДОВАНИЯ', en: 'RESEARCH FINDING' },
  'conceptual-projection': { ru: 'КОНЦЕПТУАЛЬНАЯ ПРОЕКЦИЯ', en: 'CONCEPTUAL PROJECTION' },
  'data-not-available': { ru: 'ДАННЫЕ НЕДОСТУПНЫ', en: 'DATA NOT AVAILABLE' },
};

export default function EvidenceBadge({ type }: { type: EvidenceType }) {
  const lang = useAppStore((s) => s.lang);
  return (
    <span className={`inline-block whitespace-nowrap rounded border px-1.5 py-0.5 text-[9px] font-semibold tracking-wider ${STYLES[type]}`}>
      {EVIDENCE_LABELS[type][lang]}
    </span>
  );
}
