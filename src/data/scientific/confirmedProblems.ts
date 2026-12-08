import type { ConfirmedProblem } from '../../types/scientific';

export const CONFIRMED_PROBLEMS: ConfirmedProblem[] = [
  // ---- Весь полигон / региональный уровень ----
  {
    id: 'g-contamination', zoneId: 'general',
    title: { ru: 'Историческое радиоактивное загрязнение отдельных территорий', en: 'Historical radioactive contamination of selected territories' },
    explanation: { ru: 'Испытания 1949–1989 годов оставили радиоактивное загрязнение. Оно локализовано на отдельных участках; измеренные значения приведены по зонам.', en: 'Tests between 1949 and 1989 left radioactive contamination. It is localized to selected areas; measured values are given per area.' },
    location: { ru: 'Отдельные территории полигона', en: 'Selected territories of the test site' },
    evidenceStatus: 'research-finding', sourceIds: ['rsei-2025', 'evseeva-2012'], year: '2012–2026',
  },
  {
    id: 'g-heterogeneity', zoneId: 'general',
    title: { ru: 'Пространственно неоднородное распределение радионуклидов', en: 'Spatially heterogeneous radionuclide distribution' },
    explanation: { ru: 'Активности в пробах различаются на порядки между точками отбора, встречаются локальные максимумы.', en: 'Activity concentrations in samples differ by orders of magnitude between sampling points, with local maxima.' },
    location: { ru: 'Площадки Балапан, Опытное поле, Сары-Узень', en: 'Balapan, Experimental Field, Sary-Uzen sites' },
    evidenceStatus: 'verified-measurement', sourceIds: ['evseeva-2012', 'tritium-2024'], year: '2012; 2024',
  },
  {
    id: 'g-recovery-gap', zoneId: 'general',
    title: { ru: 'Различия в экологическом восстановлении периферии и центра', en: 'Differences in ecological recovery between peripheral and central areas' },
    explanation: { ru: 'По спутниковому индексу RSEI периферийные и долинные территории восстанавливаются быстрее, центральная часть отстаёт.', en: 'According to the satellite-derived RSEI, peripheral and river-valley areas recover faster while the central part lags behind.' },
    location: { ru: 'Область исследования ~84 000 км²', en: 'Study area of ~84,000 km²' },
    evidenceStatus: 'satellite-derived', sourceIds: ['rsei-2025'], year: '2003–2023',
  },
  {
    id: 'g-water', zoneId: 'general',
    title: { ru: 'Радионуклиды в отдельных системах вода — донные отложения', en: 'Radionuclides in selected water and sediment systems' },
    explanation: { ru: 'Распределение радионуклидов между водой, осадками и растениями изучено на отдельных водных объектах. Числовые значения здесь не приводятся.', en: 'Radionuclide distribution between water, sediments and plants was studied at selected water bodies. Numerical values are not reproduced here.' },
    location: { ru: 'Отдельные водные объекты', en: 'Selected water bodies' },
    evidenceStatus: 'research-finding', sourceIds: ['water-2018'], year: '2018',
  },
  {
    id: 'g-vegetation', zoneId: 'general',
    title: { ru: 'Накопление радионуклидов в растительности в отдельных точках исследования', en: 'Radionuclide accumulation in vegetation at selected research locations' },
    explanation: { ru: 'Для Сары-Узень измерен органически связанный тритий в растениях; значения резко различаются между точками.', en: 'Organic-bound tritium in vegetation was measured at Sary-Uzen; values differ sharply between locations.' },
    location: { ru: 'Сары-Узень, отдельные точки испытаний', en: 'Sary-Uzen, selected test locations' },
    evidenceStatus: 'verified-measurement', sourceIds: ['tritium-2024'], year: '2024',
  },
  {
    id: 'g-central', zoneId: 'general',
    title: { ru: 'Устойчивая экологическая деградация в отдельных центральных районах', en: 'Persistent ecological degradation in some central areas' },
    explanation: { ru: 'Некоторые центральные участки остаются в низких классах экологического качества. Связь с остаточным загрязнением — интерпретация авторов по спутниковым данным без полевой проверки.', en: 'Some central areas remain in low ecological quality classes. The link to residual contamination is the authors\' interpretation of satellite data without field validation.' },
    location: { ru: 'Центральная часть полигона', en: 'Central part of the test site' },
    evidenceStatus: 'research-finding', sourceIds: ['rsei-2025'], year: '2003–2023',
  },

  {
    id: 'g-topsoil', zoneId: 'general',
    title: { ru: 'Радионуклиды сосредоточены в верхнем слое почвы', en: 'Radionuclides are concentrated in the topsoil layer' },
    explanation: { ru: 'Наибольшие активности обнаружены в слое 0–5 см; минимум на глубине 20–30 см. Sr-90 мигрирует вглубь быстрее остальных.', en: 'The highest activity concentrations were found in the 0–5 cm layer; minimum at 20–30 cm depth. Sr-90 migrates downward fastest.' },
    location: { ru: 'Территория полигона вне площадок испытаний', en: 'Test site territory outside test locations' },
    evidenceStatus: 'verified-measurement', sourceIds: ['panitskiy-2023'], year: '2023',
  },

  // ---- Балапан ----
  {
    id: 'bal-soil-heterogeneity', zoneId: 'balapan',
    title: { ru: 'Документированное неоднородное загрязнение почв', en: 'Documented heterogeneous soil contamination' },
    explanation: { ru: 'Активности в пробах почвы различаются на несколько порядков (например, Cs-137: 42,6–17 646 Бк/кг).', en: 'Activity concentrations in soil samples differ by several orders of magnitude (e.g. Cs-137: 42.6–17,646 Bq/kg).' },
    location: { ru: 'Техническая площадка Балапан', en: 'Balapan technical area' },
    evidenceStatus: 'verified-measurement', sourceIds: ['evseeva-2012'], year: '2012',
  },
  {
    id: 'bal-radionuclides', zoneId: 'balapan',
    title: { ru: 'Измерены Cs-137, Sr-90, Eu-152, Eu-154, Co-60 и Am-241', en: 'Measured Cs-137, Sr-90, Eu-152, Eu-154, Co-60 and Am-241' },
    explanation: { ru: 'Приведены минимум и максимум по собранным пробам, не средние по зоне.', en: 'Minimum and maximum over collected samples are given, not zone averages.' },
    location: { ru: 'Техническая площадка Балапан', en: 'Balapan technical area' },
    evidenceStatus: 'verified-measurement', sourceIds: ['evseeva-2012'], year: '2012',
  },

  {
    id: 'bal-tritium-gw', zoneId: 'balapan',
    title: { ru: 'Тритий в подземных водах у Атомного озера', en: 'Tritium in groundwater near the Atomic Lake' },
    explanation: { ru: 'Удельная активность трития в подземных водах у русла реки достигает 95 000 Бк/л.', en: 'Tritium specific activity in groundwater near the river bed reaches up to 95,000 Bq/L.' },
    location: { ru: 'Окрестности Атомного озера, Балапан', en: 'Vicinity of the Atomic Lake, Balapan' },
    evidenceStatus: 'verified-measurement', sourceIds: ['balapan-h3'], year: '—',
  },

  // ---- Опытное поле ----
  {
    id: 'ef-soil', zoneId: 'experimental-field',
    title: { ru: 'Документированные активности Cs-137 и Sr-90 в почве', en: 'Documented Cs-137 and Sr-90 activity concentrations in soil' },
    explanation: { ru: 'Cs-137: 87–400 Бк/кг; Sr-90: 94–1000 Бк/кг в собранных пробах.', en: 'Cs-137: 87–400 Bq/kg; Sr-90: 94–1000 Bq/kg in collected samples.' },
    location: { ru: 'Техническая площадка Опытное поле', en: 'Experimental Field technical area' },
    evidenceStatus: 'verified-measurement', sourceIds: ['evseeva-2012'], year: '2012',
  },
  {
    id: 'ef-water', zoneId: 'experimental-field',
    title: { ru: 'Исследования воды, донных отложений и водной растительности', en: 'Research on water, sediment and aquatic vegetation' },
    explanation: { ru: 'Изучено распределение радионуклидов в системе вода — осадки — растения.', en: 'Radionuclide distribution in the water–sediment–plant system was studied.' },
    location: { ru: 'Водные объекты территории Опытного поля', en: 'Water bodies of the Experimental Field area' },
    evidenceStatus: 'research-finding', sourceIds: ['water-2018'], year: '2018',
  },

  // ---- Сары-Узень ----
  {
    id: 'su-rsei-poor', zoneId: 'sary-uzen',
    title: { ru: 'Класс Poor по RSEI в 2023 году', en: 'Poor RSEI classification in 2023' },
    explanation: { ru: 'Исследование отмечает Сары-Узень как участок, оставшийся в категории Poor, в отличие от большей части центральной зоны.', en: 'The study identifies Sary-Uzen as remaining in the Poor category, unlike most of the central zone.' },
    location: { ru: 'Площадка Сары-Узень', en: 'Sary-Uzen site' },
    evidenceStatus: 'satellite-derived', sourceIds: ['rsei-2025'], year: '2023',
  },
  {
    id: 'su-residues', zoneId: 'sary-uzen',
    title: { ru: 'Остаточные радиоактивные вещества, влияющие на восстановление', en: 'Persistent radioactive residues affecting ecological recovery' },
    explanation: { ru: 'Авторы связывают медленное восстановление с историей подземных испытаний. Это интерпретация по спутниковым данным без полевой проверки.', en: 'The authors link slow recovery to the history of underground tests. This is an interpretation of satellite data without field validation.' },
    location: { ru: 'Площадка Сары-Узень', en: 'Sary-Uzen site' },
    evidenceStatus: 'research-finding', sourceIds: ['rsei-2025'], year: '2026',
  },
  {
    id: 'su-tritium', zoneId: 'sary-uzen',
    title: { ru: 'Тритий в растительности', en: 'Documented tritium in vegetation' },
    explanation: { ru: 'OBT: фон 21,5 Бк/кг; между скважинами от <7 до 125 Бк/кг; локальный максимум у скважины 101 — 200 000 Бк/кг.', en: 'OBT: background 21.5 Bq/kg; between boreholes <7 to 125 Bq/kg; localized maximum near borehole 101 of 200,000 Bq/kg.' },
    location: { ru: 'Отдельные точки испытаний Сары-Узень', en: 'Selected test locations at Sary-Uzen' },
    evidenceStatus: 'verified-measurement', sourceIds: ['tritium-2024'], year: '2024',
  },
  {
    id: 'su-water', zoneId: 'sary-uzen',
    title: { ru: 'Исследования воды, донных отложений и растений', en: 'Research on water, sediment and plants' },
    explanation: { ru: 'Изучено распределение радионуклидов между водой, осадками и водной растительностью.', en: 'Radionuclide distribution between water, sediments and aquatic vegetation was studied.' },
    location: { ru: 'Водные объекты площадки Сары-Узень', en: 'Water bodies of the Sary-Uzen site' },
    evidenceStatus: 'research-finding', sourceIds: ['water-2018'], year: '2018',
  },

  // ---- Телькем ----
  {
    id: 'tk-water', zoneId: 'telkem',
    title: { ru: 'Исследования воды, донных отложений и водных растений', en: 'Research on water, bottom sediments and aquatic plants' },
    explanation: { ru: 'Водные объекты территории включены в исследование системы вода — осадки — растения.', en: 'Water bodies of the area were included in the water–sediment–plant study.' },
    location: { ru: 'Водные объекты территории Телькем', en: 'Water bodies of the Telkem area' },
    evidenceStatus: 'research-finding', sourceIds: ['water-2018'], year: '2018',
  },
  {
    id: 'tk-distribution', zoneId: 'telkem',
    title: { ru: 'Изучение распределения радионуклидов', en: 'Radionuclide distribution studies' },
    explanation: { ru: 'Исследовано распределение радионуклидов между компонентами водной системы. Числовые значения здесь не приводятся.', en: 'Radionuclide distribution between components of the aquatic system was studied. Numerical values are not reproduced here.' },
    location: { ru: 'Территория Телькем', en: 'Telkem area' },
    evidenceStatus: 'research-finding', sourceIds: ['water-2018'], year: '2018',
  },

  // ---- Дегелен ----
  {
    id: 'dg-tunnel-soil', zoneId: 'degelen',
    title: { ru: 'Повышенные уровни радионуклидов сохраняются вблизи отдельных туннелей', en: 'Elevated radionuclide levels persist near certain tunnels' },
    explanation: { ru: 'В зонах водотоков из туннелей наибольшее накопление Cs-137, Sr-90, Am-241 и Pu-239+240 приходится на мелкозернистые (пылеватые, глинистые) фракции почвы; концентрация растёт с уменьшением размера частиц.', en: 'In watercourse zones emerging from tunnels, Cs-137, Sr-90, Am-241 and Pu-239+240 accumulate most in fine-grained (silty, clay) soil fractions; concentration increases as particle size decreases.' },
    location: { ru: 'Зоны водотоков у туннелей Дегелена', en: 'Watercourse zones near Degelen tunnels' },
    evidenceStatus: 'research-finding', sourceIds: ['degelen-soil'], year: '—',
  },
  {
    id: 'dg-plants', zoneId: 'degelen',
    title: { ru: 'Растения у туннелей накапливают Sr-90 и Pu-239+240 сильнее, чем подземные воды', en: 'Plants near tunnels accumulate more Sr-90 and Pu-239+240 than groundwater' },
    explanation: { ru: 'Максимум Sr-90 в растениях 350 Бк/кг против 14 в подземных водах; Pu-239+240: 13 против 0,002. Растения служат индикатором загрязнения заглублённых слоёв почвы.', en: 'Maximum Sr-90 in plants 350 Bq/kg versus 14 in groundwater; Pu-239+240: 13 versus 0.002. Plants act as indicators of contamination in buried soil layers.' },
    location: { ru: 'Район туннелей подземных испытаний, Дегелен', en: 'Underground-test tunnel area, Degelen' },
    evidenceStatus: 'verified-measurement', sourceIds: ['ctbto-degelen'], year: '—',
  },
  {
    id: 'dg-water', zoneId: 'degelen',
    title: { ru: 'Оценено загрязнение ручьёв Дегелена, колодцев и скважин искусственными радионуклидами', en: 'Contamination of Degelen streams, wells and boreholes with artificial radionuclides assessed' },
    explanation: { ru: 'Объекты рассмотрены как потенциальные источники питьевой воды; выявлены основные радионуклиды-загрязнители и объекты, удовлетворяющие гигиеническим критериям.', en: 'The objects were examined as potential drinking-water sources; main radionuclide contaminants and objects meeting hygienic criteria were identified.' },
    location: { ru: 'Ручьи и подземные источники Дегелена', en: 'Degelen streams and underground water sources' },
    evidenceStatus: 'research-finding', sourceIds: ['rsc-2023'], year: '2023',
  },
];
