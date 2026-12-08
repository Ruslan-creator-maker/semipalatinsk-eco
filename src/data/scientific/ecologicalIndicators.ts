import type { LText } from '../../types';
import type { Measurement, RsEiClass } from '../../types/scientific';

/**
 * Источник: Sairike et al., Sustainability 2026, 18(1), 206 (rsei-2025). Значения сверены с текстом статьи.
 * ВАЖНО: это региональные значения для области исследования ~84 000 км² (полигон + окружение),
 * а не измерения для отдельной зоны и не для полигона отдельно.
 */
export const REGIONAL_SCOPE: LText = {
  ru: 'Региональная область исследования (~84 000 км²: полигон и прилегающие территории)',
  en: 'Regional study area (~84,000 km²: test site and surrounding areas)',
};

const base = {
  location: 'Semipalatinsk Test Site and surrounding areas',
  geographicScope: 'Regional study area, approx. 84,000 km²',
  methodology: 'Landsat 5 TM / Landsat 8 OLI, 30 m, growing-season composites (15 June – 15 August), Google Earth Engine',
  sourceId: 'rsei-2025',
};

export const ECOLOGICAL_MEASUREMENTS: Measurement[] = [
  { ...base, id: 'ndvi-2003', indicator: 'Mean NDVI', label: { ru: 'Средний NDVI', en: 'Mean NDVI' }, category: 'vegetation', value: 0.398, unit: 'index (dimensionless)', year: 2003, evidenceType: 'satellite-derived' },
  { ...base, id: 'ndvi-2023', indicator: 'Mean NDVI', label: { ru: 'Средний NDVI', en: 'Mean NDVI' }, category: 'vegetation', value: 0.453, unit: 'index (dimensionless)', year: 2023, evidenceType: 'satellite-derived' },
  { ...base, id: 'rsei-2003', indicator: 'Mean RSEI', label: { ru: 'Средний RSEI', en: 'Mean RSEI' }, category: 'quality', value: 0.345, unit: 'index (0–1)', year: 2003, evidenceType: 'satellite-derived' },
  { ...base, id: 'rsei-2023', indicator: 'Mean RSEI', label: { ru: 'Средний RSEI', en: 'Mean RSEI' }, category: 'quality', value: 0.447, unit: 'index (0–1)', year: 2023, evidenceType: 'satellite-derived' },
  {
    ...base, id: 'ndbsi-trend', indicator: 'NDBSI (trend only)', label: { ru: 'NDBSI (только тенденция)', en: 'NDBSI (trend only)' },
    category: 'erosion', value: null, unit: 'index (dimensionless)', year: 2023, evidenceType: 'satellite-derived',
    note: { ru: 'Публикация описывает общую тенденцию к снижению 2003–2023. Числовые значения не извлечены и не приводятся.', en: 'The publication reports a general downward trend 2003–2023. Numerical values were not extracted and are not shown.' },
  },
];

export const RSEI_REPORTED_CHANGE_PCT = 29.59; // как заявлено авторами в аннотации

/**
 * Классы RSEI. Poor / Fair / Moderate и объединённый класс Good+Excellent сверены с текстом статьи
 * (Good+Excellent: 4.04% в 2003 и 8.87% в 2023).
 * Раздельные значения Good/Excellent, переданные командой (3.73/0.36 и 8.18/0.53), в тексте статьи не найдены
 * и дают суммы 4.09% / 8.71%, не совпадающие с опубликованными 4.04% / 8.87%, поэтому здесь не используются.
 */
export const RSEI_CLASSES: RsEiClass[] = [
  { id: 'poor', label: { ru: 'Плохое (Poor)', en: 'Poor' }, y2003: 14.99, y2023: 0.61 },
  { id: 'fair', label: { ru: 'Низкое (Fair)', en: 'Fair' }, y2003: 51.9, y2023: 34.92 },
  { id: 'moderate', label: { ru: 'Среднее (Moderate)', en: 'Moderate' }, y2003: 29.02, y2023: 55.76 },
  { id: 'goodExcellent', label: { ru: 'Good + Excellent', en: 'Good + Excellent' }, y2003: 4.04, y2023: 8.87 },
];

export const STUDY_META = {
  areaKm2: 84000,
  resolutionM: 30,
  growingSeason: { ru: '15 июня – 15 августа', en: '15 June – 15 August' } as LText,
  years: [2003, 2008, 2013, 2018, 2023],
  sensors: 'Landsat 5 TM, Landsat 8 OLI',
};

export const SARY_UZEN_RSEI = {
  zoneId: 'sary-uzen',
  year: 2023,
  category: 'Poor',
  sourceId: 'rsei-2025',
  evidenceType: 'satellite-derived' as const,
};
