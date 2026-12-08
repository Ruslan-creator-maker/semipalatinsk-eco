import type { Measurement } from '../../types/scientific';

/**
 * Evseeva et al. (2012), J. Environ. Radioact. 109, 52–59 (evseeva-2012).
 * Диапазоны в собранных пробах почвы, НЕ средние значения по зонам.
 * Значения переданы командой; сверить с оригиналом перед защитой.
 */
const common = { category: 'soil' as const, value: null, unit: 'Bq/kg', year: 2012, evidenceType: 'verified-measurement' as const, sourceId: 'evseeva-2012', methodology: 'Analysis of collected soil samples (see publication for methods)' };
const bal = { ...common, zoneId: 'balapan', location: 'Balapan technical area', geographicScope: 'Soil sampling locations within the Balapan technical area (collected samples, not spatial averages)' };
const ef = { ...common, zoneId: 'experimental-field', location: 'Experimental Field technical area', geographicScope: 'Soil sampling locations within the Experimental Field technical area (collected samples, not spatial averages)' };

export const SOIL_MEASUREMENTS: Measurement[] = [
  { ...bal, id: 'bal-cs137', indicator: 'Cs-137', label: { ru: 'Цезий-137', en: 'Cs-137' }, minValue: 42.6, maxValue: 17646 },
  { ...bal, id: 'bal-sr90', indicator: 'Sr-90', label: { ru: 'Стронций-90', en: 'Sr-90' }, minValue: 96, maxValue: 18250 },
  { ...bal, id: 'bal-eu152', indicator: 'Eu-152', label: { ru: 'Европий-152', en: 'Eu-152' }, minValue: 1.05, maxValue: 11222 },
  { ...bal, id: 'bal-eu154', indicator: 'Eu-154', label: { ru: 'Европий-154', en: 'Eu-154' }, minValue: 0.6, maxValue: 4865 },
  { ...bal, id: 'bal-co60', indicator: 'Co-60', label: { ru: 'Кобальт-60', en: 'Co-60' }, minValue: 0.23, maxValue: 4893 },
  { ...bal, id: 'bal-am241', indicator: 'Am-241', label: { ru: 'Америций-241', en: 'Am-241' }, minValue: 1.2, maxValue: 1037 },
  { ...ef, id: 'ef-cs137', indicator: 'Cs-137', label: { ru: 'Цезий-137', en: 'Cs-137' }, minValue: 87, maxValue: 400 },
  { ...ef, id: 'ef-sr90', indicator: 'Sr-90', label: { ru: 'Стронций-90', en: 'Sr-90' }, minValue: 94, maxValue: 1000 },
];

export const SOIL_VARIATION_NOTE = {
  ru: 'Активности существенно различаются между точками отбора. Значения описывают собранные пробы и не должны трактоваться как равномерное загрязнение всей территории.',
  en: 'Activity concentrations vary significantly across sampling locations. These values describe collected samples and must not be interpreted as uniform contamination across the entire territory.',
};
