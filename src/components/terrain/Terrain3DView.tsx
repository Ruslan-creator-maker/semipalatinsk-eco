import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowDownToLine, Loader2, Mountain, RotateCcw, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { zoneById } from '../../data/zones';
import type { LText } from '../../types';
import { loadTerrain, type TerrainData } from '../../modules/terrain-3d/loadTerrain';
import { classifyScene } from '../../modules/terrain-3d/classify';
import { SLOPE_DEG, type SceneLayers } from '../../modules/terrain-3d/overlay';
import TerrainScene, { type CompareMode, type ViewCmd } from '../../modules/terrain-3d/TerrainScene';
import { MEASURES, measureById } from '../../data/restoration/measures';
import EvidenceBadge from '../ui/EvidenceBadge';
import { WarnBadge } from '../ui/Badge';
import ZonePlanContent from '../plan/ZonePlanContent';

type Status = 'loading' | 'ready' | 'error';
type PickKind = 'restricted' | 'water' | 'shore' | 'slope' | 'steppe';

const PICK: Record<PickKind, { title: LText; now: LText; change: LText; result: LText }> = {
  restricted: {
    title: { ru: 'Нарушенный участок', en: 'Disturbed area' },
    now: { ru: 'Светлая поверхность без растительности (карьер, солончак или нарушенный грунт; определено по цвету снимка).', en: 'Bright surface without vegetation (quarry, salt pan or disturbed ground; identified by image color).' },
    change: { ru: 'Ограждение, знаки, вышка наблюдения. Озеленения нет: сначала обследование.', en: 'Fence, signs, observation tower. No greening: survey first.' },
    result: { ru: 'Нет случайного доступа, за участком ведётся наблюдение.', en: 'No accidental access, the area is observed.' },
  },
  water: {
    title: { ru: 'Водоём', en: 'Water body' },
    now: { ru: 'Тёмная ровная поверхность на снимке (озеро или пруд).', en: 'Dark flat surface on the image (lake or pond).' },
    change: { ru: 'Береговая полоса из местных трав и кустарников, контроль воды и донных отложений, буй-пост.', en: 'Shore belt of native grasses and shrubs, water and sediment monitoring, a buoy post.' },
    result: { ru: 'Устойчивые берега, меньше выноса частиц, регулярные данные о воде.', en: 'Stable shores, less particle transport, regular water data.' },
  },
  shore: {
    title: { ru: 'Берег водоёма', en: 'Shore' },
    now: { ru: 'Полоса вдоль воды, где почва открыта ветру и волне.', en: 'A strip along the water where soil is exposed to wind and waves.' },
    change: { ru: 'Посадка местных трав и кустарников, закрепление берега.', en: 'Planting native grasses and shrubs, stabilizing the shore.' },
    result: { ru: 'Меньше эрозии берега, растения задерживают частицы стока.', en: 'Less shore erosion, plants trap runoff particles.' },
  },
  slope: {
    title: { ru: 'Склон', en: 'Slope' },
    now: { ru: `Склон круче ${SLOPE_DEG}° (расчёт по DEM): выше риск смыва почвы.`, en: `Slope steeper than ${SLOPE_DEG}° (computed from DEM): higher soil washout risk.` },
    change: { ru: 'Задернение, террасирование и водоотвод по склону.', en: 'Turfing, terracing and drainage along the slope.' },
    result: { ru: 'Меньше смыва почвы, растительный покров сохраняется.', en: 'Less soil washout, vegetation cover is kept.' },
  },
  steppe: {
    title: { ru: 'Степной участок', en: 'Steppe area' },
    now: { ru: 'Открытая степь с редким покровом.', en: 'Open steppe with sparse cover.' },
    change: { ru: 'Восстановление местной степи (ковыль, типчак): подсев и защита от нарушений.', en: 'Restoring native steppe (feather grass, fescue): reseeding and protection from disturbance.' },
    result: { ru: 'Плотнее покров: меньше пыли, корни удерживают почву.', en: 'Denser cover: less dust, roots hold the soil.' },
  },
};

const ALL_ON: SceneLayers = { vegetation: true, shore: true, restricted: true, soil: true, monitoring: true };

export default function Terrain3DView() {
  const { view3DZoneId, view3DMeasure, close3D, lang, openEco } = useAppStore();
  const ru = lang === 'ru';
  const zone = zoneById(view3DZoneId);

  const [status, setStatus] = useState<Status>('loading');
  const [data, setData] = useState<TerrainData | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [exaggeration, setExaggeration] = useState(2.5);
  const [mode, setMode] = useState<CompareMode>('compare');
  const [split, setSplit] = useState(0.5);
  const [layers, setLayers] = useState<SceneLayers>(ALL_ON);
  const [viewCmd, setViewCmd] = useState<ViewCmd>({ type: 'persp', n: 0 });
  const [satMissing, setSatMissing] = useState(false);
  const [activeMeasure, setActiveMeasure] = useState<string | null>(view3DMeasure);
  const [picked, setPicked] = useState<PickKind | null>(null);
  const [showPlan, setShowPlan] = useState(false);
  const highQuality = useMemo(() => (navigator.hardwareConcurrency ?? 8) > 4, []);
  const segments = highQuality ? 384 : 200;

  useEffect(() => {
    if (!zone) return;
    let cancelled = false;
    setStatus('loading'); setData(null);
    loadTerrain(zone.coordinates[0], zone.coordinates[1], highQuality ? 'high' : 'normal')
      .then((d) => { if (!cancelled) { setData(d); setStatus('ready'); } })
      .catch((e) => { console.warn(e); if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [zone, attempt, highQuality]);

  const masks = useMemo(() => (data ? classifyScene(data) : null), [data]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close3D(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close3D]);

  useEffect(() => {
    const m = measureById(view3DMeasure);
    if (m) { setLayers(m.layers); setMode('after'); }
  }, [view3DMeasure]);

  const applyMeasure = (id: string) => {
    const m = measureById(id);
    if (!m) return;
    setActiveMeasure(id); setLayers(m.layers); setMode('after');
  };
  const showAll = () => { setActiveMeasure(null); setLayers(ALL_ON); };
  const toggle = (k: keyof SceneLayers) => { setActiveMeasure(null); setLayers((l) => ({ ...l, [k]: !l[k] })); };

  const onPick = useCallback((u: number, v: number) => {
    if (!masks) return;
    const n = masks.n;
    const j = Math.min(n - 1, Math.max(0, Math.round(u * (n - 1))));
    const i = Math.min(n - 1, Math.max(0, Math.round(v * (n - 1))));
    const p = i * n + j;
    if (masks.restricted[p]) setPicked('restricted');
    else if (masks.water[p]) setPicked('water');
    else if (masks.shore[p]) setPicked('shore');
    else if (masks.slope[p]) setPicked('slope');
    else setPicked('steppe');
  }, [masks]);

  const onSatMissing = useCallback((m: boolean) => setSatMissing(m), []);
  if (!zone) return null;

  const active = measureById(activeMeasure);
  const st = masks?.stats;
  const pct = (km2: number) => (st ? `${((km2 / st.areaKm2) * 100).toFixed(1)}%` : '');
  const f = (v: number) => v.toFixed(1);

  const layerRows: { key: keyof SceneLayers; color: string; ru: string; en: string }[] = [
    { key: 'vegetation', color: '#4e8c3a', ru: 'Восстановление степи (зелёный)', en: 'Steppe recovery (green)' },
    { key: 'shore', color: '#246930', ru: 'Береговая полоса у водоёмов', en: 'Shore belt around water' },
    { key: 'restricted', color: '#c8463f', ru: 'Огороженные нарушенные участки (красная штриховка)', en: 'Fenced disturbed areas (red hatch)' },
    { key: 'soil', color: '#e8be3c', ru: `Защита склонов круче ${SLOPE_DEG}° (жёлтая штриховка)`, en: `Protection of slopes steeper than ${SLOPE_DEG}° (yellow hatch)` },
    { key: 'monitoring', color: '#5b8db8', ru: 'Вышки мониторинга (3D)', en: 'Monitoring towers (3D)' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-ink-950">
      {status === 'ready' && data && masks && (
        <TerrainScene data={data} masks={masks} exaggeration={exaggeration} mode={mode} split={split} layers={layers} segments={segments} viewCmd={viewCmd} onPick={onPick} onSatMissing={onSatMissing} />
      )}

      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-muted">
          <Loader2 className="animate-spin" size={16} /> {ru ? 'Загрузка рельефа и снимков' : 'Loading terrain and imagery'}
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="panel max-w-md space-y-3 p-4 text-sm">
            <div className="flex items-center gap-2 font-semibold"><AlertTriangle size={16} className="text-amber" /> {ru ? 'Не удалось загрузить рельеф' : 'Could not load terrain'}</div>
            <p className="text-xs text-muted">{ru ? 'Источник DEM недоступен или заблокирован CORS. Выдуманный рельеф не рисуется. Проверьте сеть и повторите.' : 'The DEM source is unavailable or blocked by CORS. No made-up terrain is drawn. Check the network and retry.'}</p>
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={() => setAttempt((a) => a + 1)}><RotateCcw size={13} /> {ru ? 'Повторить' : 'Retry'}</button>
              <button className="btn" onClick={close3D}>{ru ? 'Назад к карте' : 'Back to map'}</button>
            </div>
          </div>
        </div>
      )}

      {/* верхняя панель */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
        <div className="panel pointer-events-auto px-3 py-2">
          <div className="label">3D · BEFORE / AFTER</div>
          <div className="text-sm font-semibold">{zone.name[lang]}</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <WarnBadge>REAL TERRAIN (DEM)</WarnBadge>
            {zone.coordinatesStatus !== 'verified' && <WarnBadge>COORDS UNVERIFIED</WarnBadge>}
          </div>
        </div>
        <div className="pointer-events-auto flex gap-2">
          <button className="btn" onClick={() => { close3D(); openEco(zone.id); }}>{ru ? 'Экологический анализ' : 'Ecological analysis'}</button>
          <button className="btn" onClick={close3D}><X size={14} /> {ru ? 'Закрыть' : 'Close'}</button>
        </div>
      </div>

      {status === 'ready' && data && masks && (
        <>
          {mode === 'compare' && <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/80" style={{ left: `${split * 100}%` }} />}

          {/* левая колонка */}
          <div className="absolute left-3 top-24 max-h-[calc(100vh-11rem)] w-80 max-w-[85vw] space-y-2 overflow-y-auto">
            <div className="space-y-1">
              {mode !== 'after' && (
                <div className="panel inline-block px-2 py-1 text-[10px] font-semibold tracking-wider">
                  BEFORE · {satMissing ? (ru ? 'РЕЛЬЕФ БЕЗ СНИМКА' : 'TERRAIN WITHOUT IMAGERY') : 'CURRENT SATELLITE IMAGERY'}
                </div>
              )}
              {mode !== 'before' && <div className="panel ml-0 inline-block px-2 py-1 text-[10px] font-semibold tracking-wider text-accent">AFTER · {ru ? 'УЧЕБНЫЙ СЦЕНАРИЙ' : 'EDUCATIONAL SCENARIO'}</div>}
            </div>

            <details className="panel p-2 text-[11px] leading-relaxed" open>
              <summary className="cursor-pointer font-semibold">{ru ? 'Что на экране?' : 'What am I looking at?'}</summary>
              <div className="mt-1.5 space-y-1.5 text-muted">
                <p>{ru ? 'Слева (BEFORE): реальный рельеф и реальный спутниковый снимок.' : 'Left (BEFORE): real terrain and a real satellite image.'}</p>
                <p>{ru ? 'Справа (AFTER): как та же местность могла бы выглядеть после наших мер. Это фантазия проекта, нарисованная по объектам снимка (вода, голые участки, склоны, степь).' : 'Right (AFTER): how the same land could look after our measures. This is a project concept drawn from image features (water, bare areas, slopes, steppe).'}</p>
                <p className="text-fg">{ru ? 'Нажмите на любое место на карте: появится карточка «что там и что мы изменим».' : 'Click anywhere on the terrain: a card shows what is there and what we change.'}</p>
              </div>
            </details>

            {picked && (
              <div className="panel space-y-1.5 p-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold">{PICK[picked].title[lang]}</span>
                  <button className="text-muted hover:text-fg" onClick={() => setPicked(null)} aria-label="Close"><X size={14} /></button>
                </div>
                <div><span className="text-muted">{ru ? 'Сейчас: ' : 'Now: '}</span>{PICK[picked].now[lang]}</div>
                <div><span className="text-muted">{ru ? 'Что делаем: ' : 'What we do: '}</span>{PICK[picked].change[lang]}</div>
                <div><span className="text-restored">{ru ? 'Станет лучше: ' : 'Gets better: '}</span>{PICK[picked].result[lang]}</div>
                <EvidenceBadge type="conceptual-projection" />
              </div>
            )}

            <div className="panel p-2 text-xs">
              <button className="w-full text-left text-[11px] font-semibold" onClick={() => setShowPlan((v) => !v)}>
                {showPlan ? '▾' : '▸'} {ru ? 'План изменений по зоне' : 'Change plan for this area'}
              </button>
              {showPlan && <div className="mt-2"><ZonePlanContent zoneId={zone.id} /></div>}
            </div>
          </div>

          {/* правая панель */}
          <div className="panel absolute bottom-24 right-3 max-h-[70vh] w-72 max-w-[calc(100vw-1.5rem)] space-y-3 overflow-y-auto p-3 text-xs md:bottom-3 md:max-h-[calc(100vh-7rem)]">
            <div>
              <div className="label mb-1.5">{ru ? 'Мероприятия' : 'Measures'}</div>
              <div className="flex flex-wrap gap-1.5">
                {MEASURES.map((m) => (
                  <button key={m.id} onClick={() => applyMeasure(m.id)} className={`btn !px-2 !py-1 !text-[11px] ${activeMeasure === m.id ? 'btn-primary' : ''}`}>{m.stage}. {m.title[lang]}</button>
                ))}
                <button className="btn !px-2 !py-1 !text-[11px]" onClick={showAll}>{ru ? 'Все слои' : 'All layers'}</button>
              </div>
              {active && (
                <div className="mt-2 space-y-1 rounded border border-line bg-ink-900/60 p-2">
                  <div className="flex items-start justify-between gap-2"><span className="font-semibold">{active.title[lang]}</span><EvidenceBadge type="conceptual-projection" /></div>
                  <p className="text-muted">{active.description[lang]}</p>
                  <p><span className="text-restored">{ru ? 'Станет лучше: ' : 'Gets better: '}</span>{active.result[lang]}</p>
                </div>
              )}
            </div>

            <div>
              <div className="label mb-1.5">{ru ? 'Слои AFTER' : 'AFTER layers'}</div>
              <ul className="space-y-1.5">
                {layerRows.map((r) => (
                  <li key={r.key}>
                    <label className="flex cursor-pointer items-start gap-2">
                      <input type="checkbox" className="mt-0.5" checked={layers[r.key]} onChange={() => toggle(r.key)} />
                      <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: r.color }} />
                      <span>{ru ? r.ru : r.en}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {st && (
              <div className="space-y-1 border-t border-line pt-2">
                <div className="flex items-center justify-between gap-2"><span className="label">{ru ? 'Что изменится (оценка)' : 'What changes (estimate)'}</span><EvidenceBadge type="conceptual-projection" /></div>
                {!masks?.hasImagery && <p className="text-amber">{ru ? 'Снимок не загрузился: объекты не найдены.' : 'Imagery did not load: no features were found.'}</p>}
                <ul className="space-y-0.5 text-muted">
                  <li>{ru ? 'Озеленяется степь' : 'Steppe greened'}: <span className="text-fg">{f(st.vegKm2)} {ru ? 'км²' : 'km²'} ({pct(st.vegKm2)})</span></li>
                  <li>{ru ? 'Береговая полоса' : 'Shore belt'}: <span className="text-fg">{f(st.shoreKm2)} {ru ? 'км²' : 'km²'}</span> · {ru ? 'водоёмов' : 'water bodies'}: {st.waterCount}</li>
                  <li>{ru ? 'Огороженные участки' : 'Fenced areas'}: <span className="text-fg">{st.restrictedCount} · {f(st.restrictedKm2)} {ru ? 'км²' : 'km²'}</span></li>
                  <li>{ru ? 'Защита склонов' : 'Slope protection'}: <span className="text-fg">{f(st.slopeKm2)} {ru ? 'км²' : 'km²'}</span></li>
                </ul>
                <p className="text-[10px] text-muted">{ru ? 'Объекты найдены по цвету снимка и уклону DEM. Это приблизительно, не обследование.' : 'Features are found by image color and DEM slope. Approximate, not a survey.'}</p>
              </div>
            )}

            <div>
              <label className="label mb-1 block">{ru ? 'Вертикальное преувеличение' : 'Vertical exaggeration'}: ×{exaggeration.toFixed(1)}</label>
              <input type="range" min={1} max={5} step={0.1} value={exaggeration} onChange={(e) => setExaggeration(Number(e.target.value))} className="w-full accent-[#5b8db8]" />
            </div>
            <div className="space-y-1 border-t border-line pt-2 text-[11px] text-muted">
              <div>{ru ? 'Высоты по DEM' : 'DEM elevation'}: {Math.round(data.minH)}–{Math.round(data.maxH)} {ru ? 'м' : 'm'} · {ru ? 'область' : 'area'} ≈ {(data.groundSizeM / 1000).toFixed(0)}×{(data.groundSizeM / 1000).toFixed(0)} {ru ? 'км' : 'km'}</div>
              <div>{ru ? 'Рельеф: Terrain Tiles on AWS. Снимок: Esri World Imagery. Деревья и вышки схематичны и не в масштабе.' : 'Terrain: Terrain Tiles on AWS. Imagery: Esri World Imagery. Trees and towers are schematic and not to scale.'}</div>
            </div>
            <p className="rounded border border-amber/40 bg-amber/5 p-2 text-[11px] text-amber">
              {ru ? 'Учебный сценарий. Он не означает, что какая-либо территория безопасна.' : 'Educational scenario. It does not mean any area is safe.'}
            </p>
          </div>

          {/* нижняя панель */}
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 p-3 md:justify-start md:pl-[21rem]">
            <div className="panel flex overflow-hidden">
              {(['before', 'compare', 'after'] as const).map((m) => (
                <button key={m} onClick={() => setMode(m)} className={`px-3 py-1.5 text-[11px] font-semibold tracking-wider ${mode === m ? 'bg-accent/20 text-accent' : 'hover:bg-ink-700'}`}>
                  {m === 'compare' ? (ru ? 'СРАВНЕНИЕ' : 'COMPARE') : m.toUpperCase()}
                </button>
              ))}
            </div>
            {mode === 'compare' && <input type="range" min={0} max={1} step={0.005} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="w-48 accent-white" aria-label="Before / After" />}
            <button className="btn" onClick={() => setViewCmd((v) => ({ type: 'top', n: v.n + 1 }))}><ArrowDownToLine size={13} /> {ru ? 'Вид сверху' : 'Top view'}</button>
            <button className="btn" onClick={() => setViewCmd((v) => ({ type: 'persp', n: v.n + 1 }))}><Mountain size={13} /> {ru ? 'Перспектива' : 'Perspective'}</button>
          </div>
        </>
      )}
    </div>
  );
}
