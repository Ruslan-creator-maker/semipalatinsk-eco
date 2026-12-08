import { useAppStore } from '../../store/useAppStore';
import { useT } from '../../i18n';
import { ConfidenceBadge } from '../ui/Badge';

export default function Legend() {
  const t = useT();
  const src = useAppStore((s) => s.boundarySource);
  return (
    <div className="panel absolute right-full top-0 mr-2 w-64 space-y-3 p-3 text-xs">
      <div className="label">{t('map.legend')}</div>
      <div className="flex items-start gap-2">
        <span className="mt-1.5 inline-block w-6 shrink-0 border-t-2 border-dashed border-[#e08b87]" />
        <span>{src === 'conditional' ? t('legend.boundaryConditional') : t('legend.boundaryFile')}</span>
      </div>
      <div className="flex items-start gap-2">
        <span className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-full border-2 border-ink-950 bg-amber ring-2 ring-amber/40" />
        <span>{t('legend.zone')}</span>
      </div>
      <div className="space-y-1.5 border-t border-line pt-2">
        {(['verified', 'estimated', 'conceptual'] as const).map((c) => (
          <div key={c}><ConfidenceBadge level={c} /></div>
        ))}
      </div>
    </div>
  );
}
