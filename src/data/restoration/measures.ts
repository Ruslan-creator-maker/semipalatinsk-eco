import type { LText } from '../../types';
import { SLOPE_DEG, type SceneLayers } from '../../modules/terrain-3d/overlay';

/**
 * КОНЦЕПТУАЛЬНЫЕ данные проекта восстановления. Это не измерения и не результаты обследования.
 * Хранятся отдельно от src/data/scientific.
 */
export type MeasureId = 'assessment' | 'restricted' | 'soil' | 'vegetation' | 'monitoring';

export interface Measure {
  id: MeasureId;
  stage: number;
  title: LText;
  description: LText;
  reason: LText;
  location: LText;
  method: LText;
  result: LText;
  /** какие слои включаются на 3D-модели */
  layers: SceneLayers;
  /** слой не рисуется до результатов обследования */
  blockedUntilSurvey?: boolean;
}

const none: SceneLayers = { vegetation: false, shore: false, restricted: false, soil: false, monitoring: false };

export const MEASURES: Measure[] = [
  {
    id: 'assessment', stage: 1, layers: { ...none, monitoring: true },
    title: { ru: 'Экологическая оценка', en: 'Environmental Assessment' },
    description: { ru: 'Экологическое и радиологическое обследование территории специалистами: отбор проб почвы, воды и растительности, измерение мощности дозы.', en: 'Ecological and radiological survey by specialists: soil, water and vegetation sampling, dose-rate measurement.' },
    reason: { ru: 'Границы зон и допустимые мероприятия определяются только по результатам обследования. По большей части территории зональных измерений в проекте нет.', en: 'Zone boundaries and permissible measures are determined only from survey results. The project has no zone-level measurements for most of the territory.' },
    location: { ru: 'Все исследуемые зоны; приоритет у участков с наименьшим объёмом опубликованных данных.', en: 'All research areas; priority for areas with the least published data.' },
    method: { ru: 'Сеть точек отбора проб, гамма-съёмка, лабораторный анализ радионуклидов, дешифрирование спутниковых снимков. На модели посты стоят на найденных объектах (учебный сценарий).', en: 'Sampling network, gamma survey, laboratory radionuclide analysis, satellite image interpretation. Points on the model are illustrative.' },
    result: { ru: 'Карта подтверждённых данных, по которой остальные мероприятия уточняются или отклоняются.', en: 'A map of confirmed data used to refine or reject the other measures.' },
  },
  {
    id: 'restricted', stage: 2, layers: { ...none, restricted: true },
    title: { ru: 'Управление зонами ограниченного доступа', en: 'Restricted Area Management' },
    description: { ru: 'Обозначение и ограничение доступа к участкам, требующим специального контроля.', en: 'Marking and restricting access to areas that require special control.' },
    reason: { ru: 'Измерения показывают сильную неоднородность и локальные максимумы: тритий у скважины 101 до 200 000 Бк/кг, Cs-137 на Балапане до 17 646 Бк/кг.', en: 'Measurements show strong heterogeneity and local maxima: tritium near borehole 101 up to 200,000 Bq/kg, Cs-137 at Balapan up to 17,646 Bq/kg.' },
    location: { ru: 'Участки, определённые по результатам обследования. На модели: огороженные светлые нарушенные участки, найденные на спутниковом снимке.', en: 'Areas identified by the survey. On the model: fenced bright disturbed areas found on the satellite image.' },
    method: { ru: 'Знаки, ограждения, учёт доступа. Реальные границы определяет обследование; на модели участки найдены по цвету снимка.', en: 'Signage, fencing, access control. Boundaries are defined by the survey, not by this model.' },
    result: { ru: 'Снижение вероятности контакта людей и животных с участками повышенной активности.', en: 'Lower likelihood of people and animals coming into contact with areas of elevated activity.' },
  },
  {
    id: 'soil', stage: 3, layers: { ...none, soil: true },
    title: { ru: 'Защита почв', en: 'Soil Protection' },
    description: { ru: 'Защита почв от эрозии и деградации с учётом местных условий.', en: 'Protecting soils from erosion and degradation, adapted to local conditions.' },
    reason: { ru: 'Радионуклиды сосредоточены в верхнем слое почвы (0–5 см), поэтому нарушение дернины и эрозия могут их перераспределять. Региональный индекс NDBSI снижается, но зональных значений нет.', en: 'Radionuclides are concentrated in the topsoil (0–5 cm), so turf disturbance and erosion may redistribute them. The regional NDBSI is decreasing, but there are no zone-level values.' },
    location: { ru: 'Склоны круче ' + SLOPE_DEG + '° внутри области 3D-модели (расчёт по DEM).', en: 'Slopes steeper than ' + SLOPE_DEG + '° within the 3D model area (computed from DEM).' },
    method: { ru: 'Сохранение растительной дернины, исключение нарушения поверхности, закрепление склонов. Конкретные меры выбираются после обследования.', en: 'Preserve turf, avoid surface disturbance, stabilize slopes. Specific measures are chosen after the survey.' },
    result: { ru: 'Условный: снижение риска эрозии на склонах-кандидатах.', en: 'Conceptual: reduced erosion risk on candidate slopes.' },
  },
  {
    id: 'vegetation', stage: 4, layers: { ...none, vegetation: true, shore: true },
    title: { ru: 'Восстановление местной растительности', en: 'Native Vegetation Recovery' },
    description: { ru: 'Восстановление местной степной растительности на территориях, где это разрешено результатами обследования.', en: 'Recovery of native steppe vegetation on territories where this is permitted by survey results.' },
    reason: { ru: 'Региональный NDVI вырос с 0,398 до 0,453 (2003–2023), но Сары-Узень остаётся в классе Poor по RSEI. Растения накапливают радионуклиды (тритий на Сары-Узень, Sr-90 на Дегелене), поэтому озеленение не делает территорию безопасной.', en: 'Regional NDVI rose from 0.398 to 0.453 (2003–2023), but Sary-Uzen remains in the Poor RSEI class. Plants accumulate radionuclides (tritium at Sary-Uzen, Sr-90 at Degelen), so greening does not make an area safe.' },
    location: { ru: 'Степные участки и береговая полоса вокруг водоёмов; огороженные участки не озеленяются.', en: 'Steppe areas and the shore belt around water bodies; fenced areas are not greened.' },
    method: { ru: 'Подбор местных видов и участков только после обследования и согласования со специалистами.', en: 'Selection of native species and sites only after the survey and approval by specialists.' },
    result: { ru: 'Условный: устойчивый растительный покров на одобренных участках. Не означает снижения радиационной опасности.', en: 'Conceptual: stable vegetation cover on approved sites. Does not imply reduced radiation hazard.' },
  },
  {
    id: 'monitoring', stage: 5, layers: { ...none, monitoring: true },
    title: { ru: 'Экологический мониторинг', en: 'Environmental Monitoring' },
    description: { ru: 'Постоянное наблюдение за экологическим состоянием территории.', en: 'Continuous observation of the ecological condition of the territory.' },
    reason: { ru: 'Официальный мониторинг НЯЦ РК ведётся с 2022 года (гамма-фон, воды, аэрозоли, почва, растительность), но числовые результаты в публикации не приводятся. Исследование RSEI 2003–2023 не имело полевой валидации.', en: 'Official NNC RK monitoring has run since 2022 (gamma dose rate, water, aerosols, soil, vegetation), but the publication gives no numerical results. The 2003–2023 RSEI study had no field validation.' },
    location: { ru: 'Все зоны. На модели: вышки на крупных огороженных участках и у водоёмов.', en: 'All areas. On the model: towers at the largest fenced areas and by water bodies.' },
    method: { ru: 'Постоянные точки наблюдения, повторные снимки Landsat/Sentinel-2 (NDVI, RSEI) и сопоставление с наземными измерениями.', en: 'Permanent observation points, repeated Landsat/Sentinel-2 imagery (NDVI, RSEI) compared with ground measurements.' },
    result: { ru: 'Ряды наблюдений для оценки динамики и корректировки мероприятий.', en: 'Observation series for assessing dynamics and adjusting measures.' },
  },
];

export const measureById = (id: string | null) => MEASURES.find((m) => m.id === id) ?? null;
