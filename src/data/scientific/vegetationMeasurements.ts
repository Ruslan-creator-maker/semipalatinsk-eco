import type { Measurement } from '../../types/scientific';

/**
 * Tritium in vegetation at Sary-Uzen, Ecotoxicol. Environ. Saf. 2024, 288, 117387 (tritium-2024).
 * Это органически связанный тритий (OBT) в растениях, НЕ мощность гамма-дозы.
 * Значения переданы командой; сверить с оригиналом перед защитой.
 */
const common = {
  category: 'vegetation' as const, zoneId: 'sary-uzen', unit: 'Bq/kg', year: 2024, evidenceType: 'verified-measurement' as const, sourceId: 'tritium-2024',
  location: 'Sary-Uzen site, nuclear test locations',
  geographicScope: 'Vegetation samples at selected test locations (borehole scale), not the whole Sary-Uzen territory',
  methodology: 'Organic-bound tritium (OBT) in vegetation samples (see publication for methods)',
};

export const VEGETATION_MEASUREMENTS: Measurement[] = [
  { ...common, id: 'su-obt-background', indicator: 'OBT in vegetation, background', label: { ru: 'OBT в растениях: фон', en: 'OBT in vegetation: background' }, value: 21.5 },
  { ...common, id: 'su-obt-between', indicator: 'OBT in vegetation, between boreholes', label: { ru: 'OBT в растениях: между скважинами', en: 'OBT in vegetation: between boreholes' }, value: null, minValue: 7, minQualifier: '<', maxValue: 125 },
  { ...common, id: 'su-obt-b101', indicator: 'OBT in vegetation, near borehole 101', label: { ru: 'OBT в растениях: у скважины 101 (локальный максимум)', en: 'OBT in vegetation: near borehole 101 (local maximum)' }, value: 200000,
    note: { ru: 'Локальный максимум у одной скважины, не уровень всей территории.', en: 'Localized maximum near one borehole, not a territory-wide level.' } },
  { id: 'dg-plants-sr90', indicator: 'Sr-90 in plants near tunnels (maximum)', label: { ru: 'Sr-90 в растениях у туннелей (максимум)', en: 'Sr-90 in plants near tunnels (maximum)' }, category: 'vegetation', zoneId: 'degelen', value: null, maxValue: 350, unit: 'Bq/kg', year: null, location: 'Degelen, underground-test tunnel area', geographicScope: 'Selected tunnel sites; maxima, not averages', methodology: 'See CTBTO abstract', evidenceType: 'verified-measurement', sourceId: 'ctbto-degelen' },
  { id: 'dg-gw-sr90', indicator: 'Sr-90 in groundwater (maximum)', label: { ru: 'Sr-90 в подземных водах (максимум)', en: 'Sr-90 in groundwater (maximum)' }, category: 'radiation', zoneId: 'degelen', value: null, maxValue: 14, unit: 'Bq/kg', year: null, location: 'Degelen, underground-test tunnel area', geographicScope: 'Selected sites; maxima, not averages', methodology: 'See CTBTO abstract', evidenceType: 'verified-measurement', sourceId: 'ctbto-degelen' },
  { id: 'dg-plants-pu', indicator: 'Pu-239+240 in plants near tunnels (maximum)', label: { ru: 'Pu-239+240 в растениях (максимум)', en: 'Pu-239+240 in plants (maximum)' }, category: 'vegetation', zoneId: 'degelen', value: null, maxValue: 13, unit: 'Bq/kg', year: null, location: 'Degelen, underground-test tunnel area', geographicScope: 'Selected tunnel sites; maxima, not averages', methodology: 'See CTBTO abstract', evidenceType: 'verified-measurement', sourceId: 'ctbto-degelen' },
  { id: 'dg-gw-pu', indicator: 'Pu-239+240 in groundwater (maximum)', label: { ru: 'Pu-239+240 в подземных водах (максимум)', en: 'Pu-239+240 in groundwater (maximum)' }, category: 'radiation', zoneId: 'degelen', value: null, maxValue: 0.002, unit: 'Bq/kg', year: null, location: 'Degelen, underground-test tunnel area', geographicScope: 'Selected sites; maxima, not averages', methodology: 'See CTBTO abstract', evidenceType: 'verified-measurement', sourceId: 'ctbto-degelen' },
];
