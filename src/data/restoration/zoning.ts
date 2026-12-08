import type { LText } from '../../types';
import { SLOPE_DEG } from '../../modules/terrain-3d/overlay';
import type { MeasureId } from './measures';

export interface ZoningClass {
  id: 'green' | 'blue' | 'red' | 'yellow' | 'lightgreen';
  color: string;
  title: LText;
  purpose: LText;
  measureId: MeasureId;
  rationale: LText;
  expectedResult: LText;
  areaNote: LText;
}

const note: LText = { ru: 'Площадь считается в 3D-режиме по классификации снимка и DEM (учебный сценарий).', en: 'Area is computed in the 3D view from image classification and DEM (educational scenario).' };

export const ZONING: ZoningClass[] = [
  {
    id: 'green', color: '#4e8c3a', measureId: 'vegetation',
    title: { ru: 'Восстановление степи', en: 'Steppe recovery' },
    purpose: { ru: 'Степные участки, где восстанавливается местный травяной покров.', en: 'Steppe areas where native grass cover is restored.' },
    rationale: { ru: 'Покров держит почву и снижает пыление; огороженные участки не озеленяются.', en: 'Cover holds the soil and reduces dust; fenced areas are not greened.' },
    expectedResult: { ru: 'Плотнее покров, меньше пыли и смыва. Не означает снижения радиационной опасности.', en: 'Denser cover, less dust and washout. Does not imply reduced radiation hazard.' },
    areaNote: note,
  },
  {
    id: 'blue', color: '#5b8db8', measureId: 'monitoring',
    title: { ru: 'Мониторинг', en: 'Monitoring' },
    purpose: { ru: 'Вышки-посты на огороженных участках и у водоёмов.', en: 'Tower posts at fenced areas and water bodies.' },
    rationale: { ru: 'Нужны ряды измерений и наземная проверка спутниковых индексов.', en: 'Measurement series and ground checks of satellite indices are needed.' },
    expectedResult: { ru: 'Видно, как меняется ситуация и помогают ли меры.', en: 'Shows how the situation changes and whether measures help.' },
    areaNote: { ru: 'Точечный слой: до 5 постов в области модели.', en: 'Point layer: up to 5 posts in the model area.' },
  },
  {
    id: 'red', color: '#c8463f', measureId: 'restricted',
    title: { ru: 'Ограниченный доступ', en: 'Restricted access' },
    purpose: { ru: 'Светлые нарушенные участки: ограждение и знаки.', en: 'Bright disturbed areas: fencing and signs.' },
    rationale: { ru: 'Измерения показывают сильную неоднородность и локальные максимумы.', en: 'Measurements show strong heterogeneity and local maxima.' },
    expectedResult: { ru: 'Нет случайного доступа к участкам повышенной активности.', en: 'No accidental access to areas of elevated activity.' },
    areaNote: note,
  },
  {
    id: 'yellow', color: '#e8be3c', measureId: 'soil',
    title: { ru: 'Защита почв', en: 'Soil protection' },
    purpose: { ru: `Склоны круче ${SLOPE_DEG}°: задернение, водоотвод.`, en: `Slopes steeper than ${SLOPE_DEG}°: turfing, drainage.` },
    rationale: { ru: 'На склонах выше риск смыва почвы; уклон считается по реальному DEM.', en: 'Slopes have a higher soil washout risk; slope is computed from the real DEM.' },
    expectedResult: { ru: 'Меньше смыва почвы.', en: 'Less soil washout.' },
    areaNote: note,
  },
  {
    id: 'lightgreen', color: '#246930', measureId: 'vegetation',
    title: { ru: 'Береговая полоса', en: 'Shore belt' },
    purpose: { ru: 'Полоса местных трав и кустарников вокруг водоёмов.', en: 'A belt of native grasses and shrubs around water bodies.' },
    rationale: { ru: 'Закрепляет берег и задерживает частицы стока.', en: 'Holds the shore and traps runoff particles.' },
    expectedResult: { ru: 'Устойчивые берега, меньше выноса частиц в воду.', en: 'Stable shores, less particle transport into water.' },
    areaNote: note,
  },
];
