import { useEffect, useState } from 'react';
import { Bar, BarChart, Cell, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Box, TrendingDown } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { ZONES } from '../../data/zones';
import { MEASURES } from '../../data/restoration/measures';
import { ZONING } from '../../data/restoration/zoning';
import { ALL_MEASUREMENTS, findingsCount } from '../../data/scientific';
import { SCIENTIFIC_SOURCES } from '../../data/scientific/sources';
import EvidenceBadge from '../../components/ui/EvidenceBadge';
import { SourceLinks } from '../../components/ui/SourceLink';

type Sub = 'strategy' | 'zoning' | 'progress';
const TIP = { contentStyle: { background: '#10161d', border: '1px solid #263140', fontSize: 12 }, cursor: { fill: 'rgba(255,255,255,0.04)' } };
const AX = { stroke: '#8a97a8', fontSize: 11 };
const TARGET_KEY = 'sem-targets';

export default function Restoration() {
  const { lang, open3D } = useAppStore();
  const ru = lang === 'ru';
  const [sub, setSub] = useState<Sub>('strategy');
  const [zoneId, setZoneId] = useState(ZONES[0].id);
  const [zoningId, setZoningId] = useState(ZONING[0].id);

  const subs: { id: Sub; ru: string; en: string }[] = [
    { id: 'strategy', ru: 'СТРАТЕГИЯ', en: 'STRATEGY' },
    { id: 'zoning', ru: 'ЗОНИРОВАНИЕ', en: 'ZONING' },
    { id: 'progress', ru: 'ПРОГРЕСС', en: 'PROGRESS' },
  ];
  const zoning = ZONING.find((z) => z.id === zoningId)!;

  return (
    <div className="h-full overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-lg font-semibold">RESTORATION STRATEGY</h1>
          <EvidenceBadge type="conceptual-projection" />
        </div>
        <p className="text-xs text-amber">
          {ru
            ? 'Концептуальный проект, не результаты измерений. Реальные работы согласуются со специалистами и опираются на обследование. Проект не гарантирует радиационную безопасность и не объявляет территорию безопасной для доступа или сельского хозяйства.'
            : 'Conceptual project, not measurement results. Real works are agreed with specialists and rely on a survey. The project does not guarantee radiation safety and does not declare any area safe for access or agriculture.'}
        </p>

        <div className="flex gap-1 border-b border-line">
          {subs.map((s) => (
            <button key={s.id} onClick={() => setSub(s.id)} className={`border-b-2 px-3 py-2 text-[11px] font-semibold tracking-wider ${sub === s.id ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'}`}>
              {ru ? s.ru : s.en}
            </button>
          ))}
        </div>

        {sub === 'strategy' && (
          <div className="space-y-3">
            <div className="panel flex flex-wrap items-center gap-2 p-3 text-xs">
              <span className="text-muted">{ru ? 'Зона для 3D-визуализации:' : 'Area for 3D visualization:'}</span>
              <select value={zoneId} onChange={(e) => setZoneId(e.target.value)} className="rounded border border-line bg-ink-800 px-2 py-1">
                {ZONES.map((z) => <option key={z.id} value={z.id}>{z.name[lang]}</option>)}
              </select>
            </div>
            <ol className="space-y-3">
              {MEASURES.map((m) => (
                <li key={m.id} className="panel p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2"><span className="font-mono text-muted">{ru ? 'Этап' : 'Stage'} {m.stage}</span><span className="text-sm font-semibold">{m.title[lang]}</span></div>
                    <button className="btn" onClick={() => open3D(zoneId, m.id)}><Box size={13} /> {ru ? 'Показать в 3D' : 'Show in 3D'}</button>
                  </div>
                  <p className="mt-2">{m.description[lang]}</p>
                  <dl className="mt-3 grid gap-x-3 gap-y-2 md:grid-cols-[9rem,1fr]">
                    <dt className="text-muted">{ru ? 'Причина' : 'Reason'}</dt><dd>{m.reason[lang]}</dd>
                    <dt className="text-muted">{ru ? 'Место' : 'Location'}</dt><dd>{m.location[lang]}</dd>
                    <dt className="text-muted">{ru ? 'Способ (концептуально)' : 'Method (conceptual)'}</dt><dd>{m.method[lang]}</dd>
                    <dt className="text-muted">{ru ? 'Ожидаемый результат' : 'Expected result'}</dt><dd>{m.result[lang]} <EvidenceBadge type="conceptual-projection" /></dd>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        )}

        {sub === 'zoning' && (
          <div className="grid gap-3 md:grid-cols-[16rem,1fr]">
            <ul className="space-y-2">
              {ZONING.map((z) => (
                <li key={z.id}>
                  <button onClick={() => setZoningId(z.id)} className={`panel flex w-full items-center gap-3 p-3 text-left text-xs ${z.id === zoningId ? '!border-accent/70' : ''}`}>
                    <span className="h-4 w-4 shrink-0 rounded" style={{ background: z.color }} />
                    <span>{z.title[lang]}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="panel space-y-3 p-4 text-xs">
              <div className="flex items-center gap-2"><span className="h-4 w-4 rounded" style={{ background: zoning.color }} /><span className="text-sm font-semibold">{zoning.title[lang]}</span><EvidenceBadge type="conceptual-projection" /></div>
              <dl className="grid gap-x-3 gap-y-2 md:grid-cols-[9rem,1fr]">
                <dt className="text-muted">{ru ? 'Назначение' : 'Purpose'}</dt><dd>{zoning.purpose[lang]}</dd>
                <dt className="text-muted">{ru ? 'Мероприятие' : 'Measure'}</dt><dd>{MEASURES.find((m) => m.id === zoning.measureId)?.title[lang]}</dd>
                <dt className="text-muted">{ru ? 'Причина размещения' : 'Rationale'}</dt><dd>{zoning.rationale[lang]}</dd>
                <dt className="text-muted">{ru ? 'Ожидаемый результат' : 'Expected result'}</dt><dd>{zoning.expectedResult[lang]}</dd>
                <dt className="text-muted">{ru ? 'Площадь' : 'Area'}</dt>
                <dd>{zoning.areaNote[lang]}</dd>
              </dl>
              <button className="btn btn-primary" onClick={() => open3D(zoneId, zoning.measureId)}><Box size={13} /> {ru ? 'Показать в 3D' : 'Show in 3D'}</button>
              <p className="text-[11px] text-muted">{ru ? 'Зона для 3D выбирается во вкладке «Стратегия».' : 'The area for 3D is chosen in the Strategy tab.'}</p>
            </div>
          </div>
        )}

        {sub === 'progress' && <Progress />}
      </div>
    </div>
  );
}

function TargetChart({ title, scope, real, unitLabel, storageKey, sourceIds }: { title: string; scope: string; real: { label: string; value: number }[]; unitLabel: string; storageKey: string; sourceIds: string[] }) {
  const lang = useAppStore((s) => s.lang);
  const ru = lang === 'ru';
  const [txt, setTxt] = useState('');
  useEffect(() => {
    try { const all = JSON.parse(localStorage.getItem(TARGET_KEY) || '{}'); if (all[storageKey] !== undefined) setTxt(String(all[storageKey])); } catch { /* ignore */ }
  }, [storageKey]);
  const save = (v: string) => {
    setTxt(v);
    try { const all = JSON.parse(localStorage.getItem(TARGET_KEY) || '{}'); all[storageKey] = v; localStorage.setItem(TARGET_KEY, JSON.stringify(all)); } catch { /* ignore */ }
  };
  const t = Number(txt.replace(',', '.'));
  const valid = txt.trim() !== '' && Number.isFinite(t) && t >= 0 && t <= 1;
  const data = [...real.map((r) => ({ ...r, kind: 'real' })), ...(valid ? [{ label: 'TARGET', value: t, kind: 'target' }] : [])];
  return (
    <section className="panel space-y-3 p-4 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-sm font-semibold">{title}</h3><EvidenceBadge type="satellite-derived" /></div>
      <div className="text-[11px] text-muted">{scope}</div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid stroke="#263140" vertical={false} />
            <XAxis dataKey="label" {...AX} />
            <YAxis {...AX} domain={[0, 1]} />
            <Tooltip {...TIP} />
            <Bar dataKey="value" radius={[3, 3, 0, 0]} maxBarSize={72}>
              {data.map((d, i) => <Cell key={i} fill={d.kind === 'target' ? '#b39ddb' : '#6fa287'} />)}
              <LabelList dataKey="value" position="top" fill="#d7dee7" fontSize={11} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <label className="flex flex-wrap items-center gap-2">
        <span className="text-muted">{ru ? `Целевое значение команды (${unitLabel}, 0–1):` : `Team target (${unitLabel}, 0–1):`}</span>
        <input value={txt} onChange={(e) => save(e.target.value)} placeholder={ru ? 'не задано' : 'not set'} className="w-24 rounded border border-line bg-ink-800 px-2 py-1 font-mono" inputMode="decimal" />
        {valid && <EvidenceBadge type="conceptual-projection" />}
      </label>
      <p className="text-[11px] text-muted">{ru ? 'Столбец TARGET появляется только после ввода и является целью, а не достигнутым результатом. Значение хранится в вашем браузере.' : 'The TARGET bar appears only after input and is a goal, not an achieved result. The value is stored in your browser.'}</p>
      <SourceLinks ids={sourceIds} />
    </section>
  );
}

function Progress() {
  const lang = useAppStore((s) => s.lang);
  const ru = lang === 'ru';
  const zonesWithMeasurements = new Set(ALL_MEASUREMENTS.filter((m) => m.zoneId).map((m) => m.zoneId)).size;
  const findings = ZONES.reduce((n, z) => n + findingsCount(z.id), 0);
  const scope = ru ? 'Регион ~84 000 км², Landsat 30 м, 2003 и 2023. Региональные значения, не по зонам.' : 'Region ~84,000 km², Landsat 30 m, 2003 and 2023. Regional values, not per area.';
  return (
    <div className="space-y-4">
      <TargetChart
        title={ru ? 'Растительность: средний NDVI' : 'Vegetation: mean NDVI'} scope={scope} unitLabel="NDVI" storageKey="ndvi"
        real={[{ label: '2003', value: 0.398 }, { label: '2023', value: 0.453 }]} sourceIds={['rsei-2025']}
      />
      <TargetChart
        title={ru ? 'Экологическое качество: средний RSEI' : 'Ecological quality: mean RSEI'} scope={scope} unitLabel="RSEI" storageKey="rsei"
        real={[{ label: '2003', value: 0.345 }, { label: '2023', value: 0.447 }]} sourceIds={['rsei-2025']}
      />
      <section className="panel space-y-2 p-4 text-xs">
        <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-sm font-semibold">{ru ? 'Эрозионно-опасная площадь' : 'Erosion-affected area'}</h3><EvidenceBadge type="satellite-derived" /></div>
        <div className="flex items-center gap-3 rounded border border-line bg-ink-900/60 p-3">
          <TrendingDown className="text-restored" size={26} />
          <p>{ru ? 'Индекс оголённой почвы NDBSI показывает общую тенденцию к снижению 2003–2023 (регион). Площадь в км² не приводится: публикация даёт тенденцию, а не площадь.' : 'The bare-soil index NDBSI shows a general downward trend 2003–2023 (regional). No area in km² is given: the publication reports a trend, not an area.'}</p>
        </div>
        <p className="text-[11px] text-muted">{ru ? 'Площадь склонов-кандидатов на защиту почв рассчитывается по DEM для каждой зоны в 3D-режиме.' : 'The area of candidate slopes for soil protection is computed from DEM per area in the 3D view.'}</p>
      </section>
      <section className="panel space-y-2 p-4 text-xs">
        <h3 className="text-sm font-semibold">{ru ? 'Состояние базы данных проекта' : 'Project database status'}</h3>
        <ul className="grid gap-2 md:grid-cols-3">
          <li className="rounded border border-line bg-ink-800/60 p-3"><div className="font-mono text-lg">{findings}</div><div className="text-muted">{ru ? 'находок по зонам' : 'findings across areas'}</div></li>
          <li className="rounded border border-line bg-ink-800/60 p-3"><div className="font-mono text-lg">{zonesWithMeasurements}/{ZONES.length}</div><div className="text-muted">{ru ? 'зон с зональными измерениями' : 'areas with area-level measurements'}</div></li>
          <li className="rounded border border-line bg-ink-800/60 p-3"><div className="font-mono text-lg">{SCIENTIFIC_SOURCES.length}</div><div className="text-muted">{ru ? 'научных источников' : 'scientific sources'}</div></li>
        </ul>
        <p className="text-[11px] text-muted">{ru ? 'Это счётчики данных проекта, а не экологические показатели территории.' : 'These are counters of project data, not ecological indicators of the territory.'}</p>
      </section>
    </div>
  );
}
