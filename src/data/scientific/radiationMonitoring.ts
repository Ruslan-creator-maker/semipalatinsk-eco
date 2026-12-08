import type { LText } from '../../types';

/** IRSE NNC RK, опубликовано 2 апреля 2025 (irse-2025). Числовых значений в публикации нет. */
export const OFFICIAL_MONITORING = {
  sourceId: 'irse-2025',
  status: { ru: 'ОФИЦИАЛЬНЫЙ МОНИТОРИНГ ПОДТВЕРЖДЁН', en: 'OFFICIAL MONITORING CONFIRMED' } as LText,
  startYear: 2022,
  latest: { ru: 'Полевая кампания март 2025, опубликовано апрель 2025', en: 'March 2025 field campaign, published April 2025' } as LText,
  publishedDate: '2025-04-02',
  institution: { ru: 'Национальный ядерный центр Республики Казахстан (Институт радиационной безопасности и экологии)', en: 'National Nuclear Center of the Republic of Kazakhstan (Institute of Radiation Safety and Ecology)' } as LText,
  scope: { ru: 'Семипалатинская зона ядерной безопасности (весь полигон, не отдельные зоны)', en: 'Semipalatinsk Nuclear Safety Zone (whole site, not individual areas)' } as LText,
  media: [
    { ru: 'Эквивалентная мощность гамма-дозы', en: 'Equivalent gamma dose rate' },
    { ru: 'Поверхностные воды', en: 'Surface water' },
    { ru: 'Подземные воды', en: 'Groundwater' },
    { ru: 'Аэрозоли воздуха', en: 'Air aerosols' },
    { ru: 'Почва', en: 'Soil' },
    { ru: 'Растительность', en: 'Vegetation' },
  ] as LText[],
  limitation: {
    ru: 'Публикация подтверждает проведение мониторинга, но не содержит числовых результатов измерений. Значения мощности дозы в приложении не приводятся.',
    en: 'The publication confirms monitoring activities but does not provide numerical measurements. No dose-rate values are shown in this application.',
  } as LText,
};
