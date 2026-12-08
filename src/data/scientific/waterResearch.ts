import type { LText } from '../../types';
import type { WaterFinding } from '../../types/scientific';

const media: LText[] = [
  { ru: 'Вода', en: 'Water' },
  { ru: 'Донные отложения', en: 'Bottom sediments' },
  { ru: 'Водная растительность', en: 'Aquatic vegetation' },
];
const summary18: LText = {
  ru: 'Исследованы водоёмы техногенного происхождения на площадках Опытное поле, Балапан, Телькем и Сары-Узень. Отбирались донные отложения, вода, прибрежные и водные растения; определялись Sr-90, Pu-239+240, Am-241 и Cs-137. Рассчитаны коэффициент распределения Kd (отложения/вода) и коэффициент накопления FV (растения/отложения). Числовые значения по площадкам внесите из таблиц статьи.',
  en: 'Man-made water bodies at the Experimental Field, Balapan, Telkem and Sary-Uzen sites were studied. Bottom sediments, water, lakeside and aquatic plants were sampled and Sr-90, Pu-239+240, Am-241 and Cs-137 determined. The distribution coefficient Kd (sediment/water) and the concentration ratio FV (plants/sediment) were calculated. Add per-site numerical values from the article tables.',
};

export const WATER_RESEARCH: WaterFinding[] = [
  ...['experimental-field', 'balapan', 'telkem', 'sary-uzen'].map((zoneId) => ({
    id: `water-${zoneId}`, zoneId, summary: summary18, media, evidenceType: 'research-finding' as const, sourceId: 'water-2018', year: 2018,
  })),
  {
    id: 'water-balapan-h3', zoneId: 'balapan',
    summary: { ru: 'Тритий в подземных водах у русла реки возле Атомного озера: удельная активность до 95 000 Бк/л.', en: 'Tritium in groundwater near the river bed by the Atomic Lake: specific activity up to 95,000 Bq/L.' },
    media: [{ ru: 'Подземные воды', en: 'Groundwater' }], evidenceType: 'verified-measurement' as const, sourceId: 'balapan-h3', year: 0,
  },
  {
    id: 'water-degelen', zoneId: 'degelen',
    summary: { ru: 'Изучены ручьи Дегелена, колодцы и скважины подземных источников как потенциальные источники питьевой воды: выявлены основные радионуклиды-загрязнители.', en: 'Degelen streams, wells and boreholes fed by underground sources were studied as potential drinking-water sources; main radionuclide contaminants were identified.' },
    media: [{ ru: 'Поверхностные воды (ручьи)', en: 'Surface water (streams)' }, { ru: 'Подземные воды', en: 'Groundwater' }], evidenceType: 'research-finding' as const, sourceId: 'rsc-2023', year: 2023,
  },
];
