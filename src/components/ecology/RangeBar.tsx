// Логарифмическая шкала 0.1 ... 100 000 Бк/кг
const MIN_LOG = -1;
const MAX_LOG = 5;
export const pos = (v: number) => Math.min(100, Math.max(0, ((Math.log10(v) - MIN_LOG) / (MAX_LOG - MIN_LOG)) * 100));

export function RangeBar({ min, max }: { min: number; max: number }) {
  const l = pos(min);
  const r = pos(max);
  return (
    <div className="relative h-2 rounded bg-ink-700">
      <div className="absolute h-2 rounded bg-accent/70" style={{ left: `${l}%`, width: `${Math.max(r - l, 1.5)}%` }} />
    </div>
  );
}

export function RangeAxis() {
  const ticks = [0.1, 1, 10, 100, 1000, 10000, 100000];
  return (
    <div className="relative mt-1 h-4 text-[9px] text-muted">
      {ticks.map((t) => (
        <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pos(t)}%` }}>
          {t >= 1000 ? `${t / 1000}k` : t}
        </span>
      ))}
    </div>
  );
}
