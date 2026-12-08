import type { Indicator, Zone } from '../../types';

const noDem = { status: 'none' as const, note: { ru: 'DEM для зоны ещё не подключён.', en: 'DEM for this zone is not connected yet.' } };

/**
 * Координаты — приблизительные центры, НЕ верифицированы (coordinatesStatus).
 * Перед защитой сверить с NNC / научными публикациями / OSM и сменить статус на 'verified'.
 */
export const ZONES: Zone[] = [
  {
    id: 'experimental-field',
    name: { ru: 'Опытное поле', en: 'Experimental Field' },
    coordinates: [77.8, 50.43],
    coordinatesStatus: 'approximate-unverified',
    zoom: 10,
    geometry: null,
    description: {
      ru: 'Равнинная площадка полигона. Направление исследования: историческое воздействие испытаний на окружающую среду.',
      en: 'Flat area of the test site. Research focus: historical environmental impact of the tests.',
    },
    historicalContext: {
      ru: 'Здесь 29 августа 1949 года проведено первое испытание советского ядерного устройства. Позднее на площадке проводились и другие наземные и воздушные испытания.',
      en: 'The first Soviet nuclear device test was carried out here on 29 August 1949. Other surface and atmospheric tests were conducted here later.',
    },
    researchDirections: [
      { ru: 'Состояние почв', en: 'Soil condition' },
      { ru: 'Состояние растительного покрова', en: 'Vegetation cover' },
      { ru: 'Мониторинг территории и ограничение доступа', en: 'Monitoring and access restriction' },
    ],
    ecologicalIssues: [], evidence: [], sources: ['nnc', 'ctbto', 'iaea'], imagery: [], terrainData: noDem, restorationPlan: [], indicators: [],
  },
  {
    id: 'degelen',
    name: { ru: 'Дегелен', en: 'Degelen' },
    coordinates: [78.05, 49.8],
    coordinatesStatus: 'approximate-unverified',
    zoom: 10,
    geometry: null,
    description: {
      ru: 'Горный массив. Направление исследования: особенности рельефа и состояние природных компонентов.',
      en: 'Mountain massif. Research focus: terrain features and condition of natural components.',
    },
    historicalContext: {
      ru: 'Горный массив диаметром около 17–18 км. С 1961 по 1989 год здесь проведено 209 испытаний в 181 туннеле (штольне).',
      en: 'Mountain massif about 17–18 km in diameter. From 1961 to 1989, 209 tests were conducted here in 181 tunnels (adits).',
    },
    researchDirections: [
      { ru: 'Особенности рельефа', en: 'Terrain features' },
      { ru: 'Состояние растительности', en: 'Vegetation condition' },
      { ru: 'Охрана естественных экосистем и мониторинг', en: 'Ecosystem protection and monitoring' },
    ],
    ecologicalIssues: [], evidence: [], sources: ['nnc', 'ctbto', 'iaea'], imagery: [], terrainData: noDem, restorationPlan: [], indicators: [],
  },
  {
    id: 'balapan',
    name: { ru: 'Балапан', en: 'Balapan' },
    coordinates: [78.95, 49.95],
    coordinatesStatus: 'approximate-unverified',
    zoom: 10,
    geometry: null,
    description: {
      ru: 'Площадка с природным ландшафтом и следами антропогенного воздействия. Направление исследования: почвы, растительность, экологический контроль.',
      en: 'Site with natural landscape and traces of anthropogenic impact. Research focus: soils, vegetation, environmental control.',
    },
    historicalContext: {
      ru: 'С 1963 по 1989 год здесь проведено 105 испытаний, в основном в вертикальных скважинах. На площадке находится озеро Чаган (Атомное озеро), образованное в 1965 году.',
      en: 'From 1963 to 1989, 105 tests were conducted here, mainly in vertical boreholes. Lake Chagan (the "Atomic Lake"), formed in 1965, is located on the site.',
    },
    researchDirections: [
      { ru: 'Состояние почв', en: 'Soil condition' },
      { ru: 'Восстановление растительности', en: 'Vegetation recovery' },
      { ru: 'Проектирование безопасных ограничений', en: 'Design of safe access restrictions' },
    ],
    ecologicalIssues: [], evidence: [], sources: ['nnc', 'ctbto', 'iaea'], imagery: [], terrainData: noDem, restorationPlan: [], indicators: [],
  },
  {
    id: 'sary-uzen',
    name: { ru: 'Сары-Узень', en: 'Sary-Uzen' },
    coordinates: [78.45, 49.75],
    coordinatesStatus: 'approximate-unverified',
    zoom: 10,
    geometry: null,
    description: {
      ru: 'Степная экосистема. Направление исследования: растительный покров, почвы, эрозия, восстановление местной флоры.',
      en: 'Steppe ecosystem. Research focus: vegetation, soils, erosion, native flora recovery.',
    },
    historicalContext: {
      ru: 'Историю использования площадки необходимо уточнить по первичным источникам. Положение точки также требует проверки.',
      en: 'The history of the site must be confirmed from primary sources. The point location also needs verification.',
    },
    researchDirections: [
      { ru: 'Растительный покров', en: 'Vegetation cover' },
      { ru: 'Эрозионные процессы', en: 'Erosion processes' },
      { ru: 'Восстановление местной флоры', en: 'Native flora recovery' },
    ],
    ecologicalIssues: [], evidence: [], sources: ['nnc', 'ctbto', 'iaea'], imagery: [], terrainData: noDem, restorationPlan: [], indicators: [],
  },
  {
    id: 'telkem',
    name: { ru: 'Телькем', en: 'Telkem' },
    coordinates: [79.05, 49.85],
    coordinatesStatus: 'approximate-unverified',
    zoom: 10,
    geometry: null,
    description: {
      ru: 'Направление исследования: экологический мониторинг, оценка состояния земель, природоохранные мероприятия.',
      en: 'Research focus: environmental monitoring, land condition assessment, conservation measures.',
    },
    historicalContext: {
      ru: 'Историю использования площадки необходимо уточнить по первичным источникам. Положение точки также требует проверки.',
      en: 'The history of the site must be confirmed from primary sources. The point location also needs verification.',
    },
    researchDirections: [
      { ru: 'Экологический мониторинг', en: 'Environmental monitoring' },
      { ru: 'Оценка состояния земель', en: 'Land condition assessment' },
      { ru: 'Природоохранные мероприятия', en: 'Conservation measures' },
    ],
    ecologicalIssues: [], evidence: [], sources: ['nnc', 'ctbto', 'iaea'], imagery: [], terrainData: noDem, restorationPlan: [], indicators: [],
  },
];

export const zoneById = (id: string | null) => ZONES.find((z) => z.id === id) ?? null;
