import type { ReactNode } from 'react';
import { TrendingDown } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { LText } from '../../types';
import type { Measurement } from '../../types/scientific';
import { useAppStore } from '../../store/useAppStore';
import { zoneById } from '../../data/zones';
import {
  ECOLOGICAL_MEASUREMENTS, OFFICIAL_MONITORING, REGIONAL_SCOPE, RSEI_CLASSES, RSEI_REPORTED_CHANGE_PCT,
  SOIL_MEASUREMENTS, SOIL_VARIATION_NOTE, STUDY_META, TOPSOIL_SHARE, VEGETATION_MEASUREMENTS, WATER_RESEARCH, evidenceTypesForZone,
} from '../../data/scientific';
import ChartCard from './ChartCard';
import { RangeAxis, RangeBar } from './RangeBar';
import EvidenceBadge from '../ui/EvidenceBadge';
import { SourceLinks, VerificationNote } from '../ui/SourceLink';
import { useZoneIndicators } from '../../modules/zone-indicators/useZoneIndicators';

type P = { zoneId: string | null };

const TIP = { contentStyle: { background: '#10161d', border: '1px solid #263140', fontSize: 12 }, cursor: { fill: 'rgba(255,255,255,0.04)' } };
const AX = { stroke: '#8a97a8', fontSize: 11 };
const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

const PERIOD_2003_2023: LText = { ru: '2003–2023 (годы: 2003, 2008, 2013, 2018, 2023)', en: '2003–2023 (years: 2003, 2008, 2013, 2018, 2023)' };
const REGIONAL_DETAIL = (zoneId: string | null): LText => ({
  ru: `${REGIONAL_SCOPE.ru}. Landsat, ${STUDY_META.resolutionM} м, вегетационный сезон ${STUDY_META.growingSeason.ru}.${zoneId ? ' Региональное значение, не измерение для этой территории.' : ''}`,
  en: `${REGIONAL_SCOPE.en}. Landsat, ${STUDY_META.resolutionM} m, growing season ${STUDY_META.growingSeason.en}.${zoneId ? ' Regional value, not a measurement for this area.' : ''}`,
});

// Пустые карточки не показываем: вместо них отображаются доступные региональные данные.
function NoData(_props: { text: LText }) {
  return null;
}

function Group({ kind, zoneId, show = true, children }: { kind: 'zone' | 'context'; zoneId: string | null; show?: boolean; children: ReactNode }) {
  const lang = useAppStore((s) => s.lang);
  if (!show) return null;
  const z = zoneById(zoneId);
  const title: LText =
    kind === 'zone'
      ? z ? { ru: `ДАННЫЕ ЗОНЫ: ${z.name.ru.toUpperCase()}`, en: `AREA DATA: ${z.name.en.toUpperCase()}` } : { ru: 'ДАННЫЕ ПО ЗОНАМ', en: 'DATA BY AREA' }
      : z ? { ru: 'РЕГИОНАЛЬНЫЙ КОНТЕКСТ (не измерения этой зоны)', en: 'REGIONAL CONTEXT (not measurements of this area)' } : { ru: 'РЕГИОНАЛЬНЫЙ ОБЗОР', en: 'REGIONAL OVERVIEW' };
  return (
    <section className="space-y-3">
      <div className={`border-b pb-1 text-[11px] font-semibold tracking-widest ${kind === 'zone' ? 'border-restored/50 text-restored' : 'border-line text-muted'}`}>{title[lang]}</div>
      {children}
    </section>
  );
}

function pair(prefix: string) {
  return ECOLOGICAL_MEASUREMENTS.filter((m) => m.id.startsWith(prefix)).map((m) => ({ label: String(m.year), value: m.value as number }));
}

function SimpleBar({ data, max, color }: { data: { label: string; value: number }[]; max: number; color: string }) {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 16, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#263140" vertical={false} />
          <XAxis dataKey="label" {...AX} />
          <YAxis {...AX} domain={[0, max]} />
          <Tooltip {...TIP} />
          <Bar dataKey="value" fill={color} radius={[3, 3, 0, 0]} maxBarSize={72}>
            <LabelList dataKey="value" position="top" fill="#d7dee7" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------- VEGETATION ---------------- */
export function VegetationTab({ zoneId }: P) {
  const lang = useAppStore((s) => s.lang);
  const showTritium = zoneId === null || zoneId === 'sary-uzen';
  const zi = useZoneIndicators();
  const zn = zoneId ? zi?.zones[zoneId]?.ndvi : undefined;
  const tritiumData = [
    { name: lang === 'ru' ? 'Фон' : 'Background', value: 21.5 },
    { name: lang === 'ru' ? 'Между скважинами (макс.)' : 'Between boreholes (max)', value: 125 },
    { name: lang === 'ru' ? 'У скважины 101 (лок. макс.)' : 'Near borehole 101 (local max)', value: 200000 },
  ];
  return (
    <div className="space-y-5">
      <Group kind="zone" zoneId={zoneId} show={Boolean(zn) || zoneId === 'degelen' || showTritium}>
      {zn && zi && (
        <ChartCard
          title={{ ru: 'NDVI территории зоны', en: 'NDVI of the area' }}
          scope={{ ru: `Круг радиусом ${zi.radiusKm} км вокруг приблизительной точки зоны (координаты не верифицированы)`, en: `${zi.radiusKm} km radius circle around the approximate zone point (coordinates unverified)` }}
          period={{ ru: '2003 и 2023', en: '2003 and 2023' }}
          evidence="satellite-derived"
          sourceIds={[]}
          note={{ ru: `Расчёт по Landsat. Метод: ${zi.method}`, en: `Landsat-based calculation. Method: ${zi.method}` }}
        >
          <SimpleBar data={Object.entries(zn as Record<string, number>).map(([y, v]) => ({ label: y, value: Number(Number(v).toFixed(3)) }))} max={0.6} color="#6fa287" />
        </ChartCard>
      )}

      {zoneId === 'degelen' && <DegelenPlantsCard />}

      {showTritium ? (
        <ChartCard
          title={{ ru: 'Тритий в растительности — Сары-Узень (OBT)', en: 'Tritium in vegetation — Sary-Uzen (OBT)' }}
          scope={{ ru: 'Отдельные точки испытаний на площадке Сары-Узень. Не уровень всей территории.', en: 'Selected test locations at the Sary-Uzen site. Not a territory-wide level.' }}
          period={{ ru: 'Публикация 2024 г.', en: 'Published 2024' }}
          evidence="verified-measurement"
          sourceIds={['tritium-2024']}
          note={{
            ru: 'OBT — тритий, связанный с органическим веществом растений (Бк/кг). Это не мощность гамма-дозы и не радиационный уровень территории. Значения сильно различаются между точками: фон 21,5; между скважинами от <7 до 125; локальный максимум у скважины 101 — 200 000 Бк/кг. Логарифмическая шкала.',
            en: 'OBT is tritium bound in the organic matter of plants (Bq/kg). It is not a gamma dose rate and not a radiation level of the territory. Values differ sharply between locations: background 21.5; between boreholes <7 to 125; localized maximum near borehole 101 of 200,000 Bq/kg. Logarithmic scale.',
          }}
        >
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tritiumData} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#263140" vertical={false} />
                <XAxis dataKey="name" {...AX} fontSize={10} interval={0} />
                <YAxis {...AX} scale="log" domain={[1, 1000000]} allowDataOverflow ticks={[1, 10, 100, 1000, 10000, 100000, 1000000]} tickFormatter={(v: number) => (v >= 1000 ? `${v / 1000}k` : String(v))} />
                <Tooltip {...TIP} formatter={(v) => [`${fmt(Number(v))} Bq/kg`, 'OBT']} />
                <Bar dataKey="value" fill="#d9a441" radius={[3, 3, 0, 0]} maxBarSize={72}>
                  <LabelList dataKey="value" position="top" fill="#d7dee7" fontSize={11} formatter={(v) => fmt(Number(v))} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1 text-[11px] text-muted">
            {VEGETATION_MEASUREMENTS.filter((m) => m.zoneId === 'sary-uzen').map((m) => (
              <li key={m.id}>
                <span className="text-fg">{m.label[lang]}:</span>{' '}
                {m.value !== null ? `${fmt(m.value)}` : `${m.minQualifier ?? ''}${m.minValue}–${m.maxValue}`} {m.unit}
              </li>
            ))}
          </ul>
        </ChartCard>
      ) : null}
      </Group>
      <Group kind="context" zoneId={zoneId}>
      <ChartCard
        title={{ ru: 'Средний NDVI — регион, 2003–2023', en: 'Mean NDVI — regional study area, 2003–2023' }}
        scope={REGIONAL_DETAIL(zoneId)}
        period={PERIOD_2003_2023}
        evidence="satellite-derived"
        sourceIds={['rsei-2025']}
        note={{
          ru: 'NDVI показывает «зелёность» растительности по спектральным каналам, а не процент растительного покрова. Рост с 0,398 до 0,453 указывает на усиление зелёной биомассы в среднем по региону.',
          en: 'NDVI measures vegetation greenness from spectral bands, not percentage vegetation cover. The rise from 0.398 to 0.453 indicates increased green biomass on average across the region.',
        }}
      >
        <SimpleBar data={pair('ndvi-')} max={0.6} color="#6fa287" />
      </ChartCard>
      </Group>
    </div>
  );
}

function DegelenPlantsCard() {
  const lang = useAppStore((s) => s.lang);
  const rows = [
    { n: 'Sr-90', plants: 350, gw: 14 },
    { n: 'Pu-239+240', plants: 13, gw: 0.002 },
  ];
  return (
    <ChartCard
      title={{ ru: 'Растения и подземные воды у туннелей — Дегелен', en: 'Plants and groundwater near tunnels — Degelen' }}
      scope={{ ru: 'Отдельные участки у туннелей подземных испытаний. Максимумы, не средние.', en: 'Selected sites near underground-test tunnels. Maxima, not averages.' }}
      period={{ ru: 'Тезисы конференции CTBTO', en: 'CTBTO conference abstract' }}
      evidence="verified-measurement"
      sourceIds={['ctbto-degelen']}
      note={{ ru: 'Максимум в растениях выше, чем в подземных водах: растения служат индикатором загрязнения заглублённых слоёв почвы.', en: 'The maximum in plants exceeds that in groundwater: plants act as indicators of contamination in buried soil layers.' }}
    >
      <table className="w-full text-xs">
        <thead>
          <tr className="text-left text-[10px] uppercase tracking-wider text-muted">
            <th className="pb-1">{lang === 'ru' ? 'Нуклид' : 'Nuclide'}</th>
            <th className="pb-1 text-right">{lang === 'ru' ? 'Растения' : 'Plants'}</th>
            <th className="pb-1 text-right">{lang === 'ru' ? 'Подз. воды' : 'Groundwater'}</th>
            <th className="pb-1 pl-2">Bq/kg</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n} className="border-t border-line">
              <td className="py-1.5 font-medium">{r.n}</td>
              <td className="py-1.5 text-right font-mono">{r.plants}</td>
              <td className="py-1.5 text-right font-mono">{r.gw}</td>
              <td className="py-1.5 pl-2 text-muted">max</td>
            </tr>
          ))}
        </tbody>
      </table>
    </ChartCard>
  );
}

/* ---------------- SOIL ---------------- */
function SoilCard({ zoneId }: { zoneId: 'balapan' | 'experimental-field' }) {
  const lang = useAppStore((s) => s.lang);
  const rows: Measurement[] = SOIL_MEASUREMENTS.filter((m) => m.zoneId === zoneId);
  const z = zoneById(zoneId);
  return (
    <ChartCard
      title={{ ru: `Радионуклиды в почве — ${z?.name.ru}`, en: `Soil radionuclides — ${z?.name.en}` }}
      scope={{ ru: 'Собранные пробы почвы на технической площадке. Это диапазоны, не средние по зоне.', en: 'Collected soil samples within the technical area. Ranges, not zone averages.' }}
      period={{ ru: 'Публикация 2012 г.', en: 'Published 2012' }}
      evidence="verified-measurement"
      sourceIds={['evseeva-2012']}
      note={SOIL_VARIATION_NOTE}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-xs">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-wider text-muted">
              <th className="pb-1 pr-2">{lang === 'ru' ? 'Нуклид' : 'Nuclide'}</th>
              <th className="pb-1 pr-2 text-right">Min</th>
              <th className="pb-1 pr-2 text-right">Max</th>
              <th className="pb-1 pr-2">Bq/kg</th>
              <th className="w-1/3 pb-1">{lang === 'ru' ? 'Диапазон (лог.)' : 'Range (log)'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id} className="border-t border-line">
                <td className="py-1.5 pr-2 font-medium">{m.indicator}</td>
                <td className="py-1.5 pr-2 text-right font-mono">{fmt(m.minValue as number)}</td>
                <td className="py-1.5 pr-2 text-right font-mono">{fmt(m.maxValue as number)}</td>
                <td className="py-1.5 pr-2 text-muted">{m.unit} · {m.year}</td>
                <td className="py-1.5"><RangeBar min={m.minValue as number} max={m.maxValue as number} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto w-1/3 min-w-[120px]"><RangeAxis /></div>
      </div>
    </ChartCard>
  );
}

export function SoilTab({ zoneId }: P) {
  const { lang, setEcoTab } = useAppStore();
  return (
    <div className="space-y-5">
      <Group kind="zone" zoneId={zoneId} show={zoneId === null || ['balapan', 'experimental-field', 'degelen'].includes(zoneId)}>
      {(zoneId === null || zoneId === 'balapan') && <SoilCard zoneId="balapan" />}
      {(zoneId === null || zoneId === 'experimental-field') && <SoilCard zoneId="experimental-field" />}
      {zoneId === 'degelen' && (
        <section className="rounded border border-line bg-ink-800/50 p-3 text-xs">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Почвы у водотоков из туннелей — Дегелен' : 'Soils near tunnel watercourses — Degelen'}</h3>
            <EvidenceBadge type="research-finding" />
          </div>
          <p className="mt-1.5 text-muted">
            {lang === 'ru'
              ? 'Изучено распределение Cs-137, Sr-90, Am-241 и Pu-239+240 по микроагрегатным фракциям почвы. Наибольшее накопление в мелкозернистых (пылеватых, глинистых) фракциях; концентрация растёт с уменьшением размера частиц. Повышенные уровни сохраняются вблизи отдельных туннелей.'
              : 'The distribution of Cs-137, Sr-90, Am-241 and Pu-239+240 across soil micro-aggregate fractions was studied. Accumulation is highest in fine-grained (silty, clay) fractions and rises as particle size decreases. Elevated levels persist near certain tunnels.'}
          </p>
          <div className="mt-2"><SourceLinks ids={['degelen-soil']} /></div>
        </section>
      )}
      </Group>
      <Group kind="context" zoneId={zoneId}>
      <ChartCard
        title={{ ru: 'Доля активности в слое 0–5 см, % от профиля 0–30 см', en: 'Share of activity in the 0–5 cm layer, % of the 0–30 cm profile' }}
        scope={{ ru: 'Территория полигона вне площадок испытаний: фоновый участок и следы выпадений 1951 и 1953 годов (не зона)', en: 'Test site territory outside test locations: background area and the 1951 and 1953 fallout plumes (not a single zone)' }}
        period={{ ru: 'Публикация 2023 г.', en: 'Published 2023' }}
        evidence="verified-measurement"
        sourceIds={['panitskiy-2023']}
        note={{ ru: 'Наибольшие активности в слое 0–5 см, минимум на глубине 20–30 см. Скорость миграции вглубь: Sr-90 > Cs-137 > Pu-239+240 > Am-241.', en: 'The highest activities are in the 0–5 cm layer, the minimum at 20–30 cm. Downward migration rate: Sr-90 > Cs-137 > Pu-239+240 > Am-241.' }}
      >
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TOPSOIL_SHARE} margin={{ top: 16, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="#263140" vertical={false} />
              <XAxis dataKey="nuclide" {...AX} />
              <YAxis {...AX} unit="%" domain={[0, 100]} />
              <Tooltip {...TIP} formatter={(v) => `${v}%`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="background" name={lang === 'ru' ? 'Фон' : 'Background'} fill="#8a97a8" radius={[3, 3, 0, 0]}><LabelList dataKey="background" position="top" fill="#d7dee7" fontSize={10} /></Bar>
              <Bar dataKey="plume1953" name={lang === 'ru' ? 'След 1953' : '1953 plume'} fill="#5b8db8" radius={[3, 3, 0, 0]}><LabelList dataKey="plume1953" position="top" fill="#d7dee7" fontSize={10} /></Bar>
              <Bar dataKey="plume1951" name={lang === 'ru' ? 'След 1951' : '1951 plume'} fill="#d9a441" radius={[3, 3, 0, 0]}><LabelList dataKey="plume1951" position="top" fill="#d7dee7" fontSize={10} /></Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
      <section className="rounded border border-line bg-ink-800/50 p-3 text-xs">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Индикатор оголённости почвы' : 'Soil exposure proxy'}</h3>
          <EvidenceBadge type="satellite-derived" />
        </div>
        <p className="mt-1.5 text-muted">
          {lang === 'ru'
            ? 'Региональная тенденция NDBSI к снижению (2003–2023) указывает на уменьшение оголённой почвы. Подробности и ограничения во вкладке «Эрозия».'
            : 'The regional NDBSI downward trend (2003–2023) suggests reduced bare soil. See the Erosion tab for details and limitations.'}
        </p>
        <button className="btn mt-2" onClick={() => setEcoTab('erosion')}>{lang === 'ru' ? 'Открыть «Эрозия»' : 'Open Erosion tab'}</button>
      </section>
      <p className="text-[11px] text-muted">
        {lang === 'ru'
          ? 'Экологическое качество почв по классам RSEI (региональное) смотрите во вкладке «Экологическое качество».'
          : 'Regional ecological quality by RSEI class is shown in the Ecological quality tab.'}
      </p>
      </Group>
    </div>
  );
}

/* ---------------- EROSION ---------------- */
export function ErosionTab({ zoneId }: P) {
  const lang = useAppStore((s) => s.lang);
  const ndbsi = ECOLOGICAL_MEASUREMENTS.find((m) => m.id === 'ndbsi-trend');
  return (
    <div className="space-y-5">
      <Group kind="context" zoneId={zoneId}>
      <ChartCard
        title={{ ru: 'NDBSI — спутниковый индикатор эрозии / оголённой почвы', en: 'NDBSI — satellite-derived erosion / bare-soil proxy' }}
        scope={REGIONAL_DETAIL(zoneId)}
        period={PERIOD_2003_2023}
        evidence="satellite-derived"
        sourceIds={['rsei-2025']}
      >
        <div className="flex items-center gap-3 rounded border border-line bg-ink-900/60 p-3">
          <TrendingDown className="text-restored" size={28} />
          <div className="text-xs">
            <div className="font-semibold">{lang === 'ru' ? 'Общая тенденция к снижению' : 'General downward trend'}</div>
            <div className="text-muted">{ndbsi?.note?.[lang]}</div>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-muted">{lang === 'ru' ? 'В публикации приводится тенденция NDBSI; числовые значения здесь не показываются.' : 'The publication reports the NDBSI trend; numerical values are not shown here.'}</p>
        <p className="mt-3 text-xs leading-relaxed">
          {lang === 'ru'
            ? 'Интерпретация авторов: меньше оголённой почвы и ниже предполагаемая интенсивность эрозии.'
            : 'Authors\' interpretation: less exposed soil and lower inferred erosion intensity.'}
        </p>
      </ChartCard>
      <section className="rounded border border-amber/40 bg-amber/5 p-3 text-xs">
        <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Ограничения индикатора' : 'Limitations of the indicator'}</h3>
        <ul className="mt-1.5 list-inside list-disc space-y-1 text-muted">
          <li>{lang === 'ru' ? 'NDBSI — косвенный показатель, а не прямое измерение потерь почвы (т/га).' : 'NDBSI is an indirect indicator, not a direct measurement of soil loss (t/ha).'}</li>
          <li>{lang === 'ru' ? 'Авторы отмечают отсутствие полевой валидации: доступ в сильно загрязнённые зоны ограничен.' : 'The authors note the absence of field validation: access to highly contaminated zones is restricted.'}</li>
          <li>{lang === 'ru' ? 'Значение региональное и не описывает отдельную зону.' : 'The value is regional and does not describe an individual area.'}</li>
        </ul>
      </section>
      </Group>
    </div>
  );
}

/* ---------------- RADIATION ---------------- */
export function RadiationTab({ zoneId }: P) {
  const lang = useAppStore((s) => s.lang);
  const om = OFFICIAL_MONITORING;
  const water = zoneId ? WATER_RESEARCH.filter((w) => w.zoneId === zoneId) : WATER_RESEARCH;
  const types = zoneId ? evidenceTypesForZone(zoneId) : [];
  return (
    <div className="space-y-5">
      <Group kind="zone" zoneId={zoneId}>
      {zoneId && (
        <section className="rounded border border-line bg-ink-800/50 p-3 text-xs">
          <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Доступные данные по территории' : 'Available evidence for this area'}</h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {types.map((t) => <EvidenceBadge key={t} type={t} />)}
          </div>
          <p className="mt-2 text-muted">
            {lang === 'ru'
              ? 'Измерения радионуклидов смотрите во вкладках «Почвы» и «Растительность». Показаны только опубликованные значения.'
              : 'See the Soil and Vegetation tabs for radionuclide measurements. Only published values are shown.'}
          </p>
        </section>
      )}

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Вода и донные отложения' : 'Water and sediment research'}</h3>
        {water.length === 0 ? (
          <NoData text={{ ru: 'Для этой территории исследований воды и донных отложений среди интегрированных источников нет.', en: 'No water or sediment study among the integrated sources for this area.' }} />
        ) : (
          water.map((w) => (
            <div key={w.id} className="rounded border border-line bg-ink-800/50 p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">{zoneById(w.zoneId)?.name[lang]}{w.year > 0 ? ` · ${w.year}` : ''}</span>
                <EvidenceBadge type={w.evidenceType} />
              </div>
              <p className="mt-1.5 text-muted">{w.summary[lang]}</p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {w.media.map((m, i) => <li key={i} className="rounded border border-line px-1.5 py-0.5 text-[11px]">{m[lang]}</li>)}
              </ul>
              <div className="mt-2 space-y-1.5">
                <SourceLinks ids={[w.sourceId]} />
                <VerificationNote ids={[w.sourceId]} lang={lang} />
              </div>
            </div>
          ))
        )}
      </section>
      </Group>
      <Group kind="context" zoneId={zoneId}>
      <section className="rounded border border-line bg-ink-800/50 p-3 text-xs">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Радиационный мониторинг' : 'Radiation monitoring'}</h3>
          <EvidenceBadge type="official-monitoring" />
        </div>
        <dl className="mt-2 grid grid-cols-[auto,1fr] gap-x-3 gap-y-1">
          <dt className="text-muted">STATUS</dt><dd className="font-semibold text-restored">{om.status[lang]}</dd>
          <dt className="text-muted">START</dt><dd>{om.startYear}</dd>
          <dt className="text-muted">LATEST SOURCE</dt><dd>{om.latest[lang]}</dd>
          <dt className="text-muted">INSTITUTION</dt><dd>{om.institution[lang]}</dd>
          <dt className="text-muted">{lang === 'ru' ? 'Охват' : 'Scope'}</dt><dd>{om.scope[lang]}</dd>
        </dl>
        <div className="mt-2">
          <div className="label mb-1">{lang === 'ru' ? 'Отбор и измерения' : 'Sampling and measurements'}</div>
          <ul className="flex flex-wrap gap-1.5">
            {om.media.map((m, i) => <li key={i} className="rounded border border-line px-1.5 py-0.5 text-[11px]">{m[lang]}</li>)}
          </ul>
        </div>
        <p className="mt-2 text-[11px] text-amber">{om.limitation[lang]}</p>
        <div className="mt-2 space-y-1.5">
          <SourceLinks ids={[om.sourceId]} />
          <VerificationNote ids={[om.sourceId]} lang={lang} />
        </div>
      </section>

      </Group>
    </div>
  );
}

/* ---------------- QUALITY ---------------- */
export function QualityTab({ zoneId }: P) {
  const lang = useAppStore((s) => s.lang);
  const classData = RSEI_CLASSES.map((c) => ({ name: c.label[lang], y2003: c.y2003, y2023: c.y2023 }));
  return (
    <div className="space-y-5">
      <Group kind="zone" zoneId={zoneId} show={zoneId === null || zoneId === 'sary-uzen'}>
      {(zoneId === null || zoneId === 'sary-uzen') ? (
        <section className="rounded border border-amber/40 bg-amber/5 p-3 text-xs">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-sm font-semibold">{lang === 'ru' ? 'Сары-Узень: класс Poor в 2023 году' : 'Sary-Uzen: Poor class in 2023'}</h3>
            <EvidenceBadge type="satellite-derived" />
          </div>
          <p className="mt-1.5 text-muted">
            {lang === 'ru'
              ? 'Исследование отмечает Сары-Узень как участок, где экологическое восстановление идёт медленно: он остался в категории Poor. Авторы связывают это с историей подземных испытаний. Вывод относится к Сары-Узень и не распространяется на весь полигон.'
              : 'The study identifies Sary-Uzen as an area where ecological recovery remains slow: it stayed in the Poor category. The authors link this to the history of underground tests. The finding applies to Sary-Uzen and must not be generalized to the whole test site.'}
          </p>
          <div className="mt-2"><SourceLinks ids={['rsei-2025']} /></div>
        </section>
      ) : null}

      </Group>
      <Group kind="context" zoneId={zoneId}>
      <ChartCard
        title={{ ru: 'RSEI — экологическое качество, регион', en: 'RSEI — ecological quality, regional study area' }}
        scope={REGIONAL_DETAIL(zoneId)}
        period={PERIOD_2003_2023}
        evidence="satellite-derived"
        sourceIds={['rsei-2025']}
        note={{
          ru: `RSEI (0–1) объединяет зелёность (NDVI), влажность (WET), сухость (NDBSI) и температуру (LST). Чем выше значение, тем лучше экологическое качество. Относительное изменение по данным авторов: +${RSEI_REPORTED_CHANGE_PCT}%.`,
          en: `RSEI (0–1) combines greenness (NDVI), wetness (WET), dryness (NDBSI) and heat (LST). Higher values mean better ecological quality. Relative change as reported by the authors: +${RSEI_REPORTED_CHANGE_PCT}%.`,
        }}
      >
        <SimpleBar data={pair('rsei-')} max={0.6} color="#5b8db8" />
      </ChartCard>

      <ChartCard
        title={{ ru: 'Распределение классов RSEI, % площади', en: 'RSEI class distribution, % of area' }}
        scope={REGIONAL_DETAIL(zoneId)}
        period={{ ru: '2003 и 2023', en: '2003 and 2023' }}
        evidence="satellite-derived"
        sourceIds={['rsei-2025']}
        note={{
          ru: 'Good и Excellent показаны одним классом: так значения опубликованы в статье (4,04% и 8,87%).',
          en: 'Good and Excellent are shown as one class, as the values are published in the article (4.04% and 8.87%).',
        }}
      >
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classData} margin={{ top: 16, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="#263140" vertical={false} />
              <XAxis dataKey="name" {...AX} fontSize={10} interval={0} />
              <YAxis {...AX} unit="%" domain={[0, 60]} />
              <Tooltip {...TIP} formatter={(v) => `${v}%`} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="y2003" name="2003" fill="#8a97a8" radius={[3, 3, 0, 0]}>
                <LabelList dataKey="y2003" position="top" fill="#d7dee7" fontSize={10} />
              </Bar>
              <Bar dataKey="y2023" name="2023" fill="#6fa287" radius={[3, 3, 0, 0]}>
                <LabelList dataKey="y2023" position="top" fill="#d7dee7" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <section className="rounded border border-line bg-ink-800/50 p-3 text-[11px] text-muted">
        {lang === 'ru'
          ? 'Ограничения: индекс основан на спутниковых данных без полевой валидации; шаг по времени пять лет; применимость в сильно загрязнённых зонах требует осторожности (спектральный отклик может зависеть от радиационных изменений растительности и почв).'
          : 'Limitations: the index relies on satellite data without field validation; five-year time step; applicability in strongly contaminated zones requires caution (spectral response may be affected by radiation-induced changes in vegetation and soils).'}
      </section>
      </Group>
    </div>
  );
}
