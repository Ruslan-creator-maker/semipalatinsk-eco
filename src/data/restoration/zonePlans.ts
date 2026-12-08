import type { LText } from '../../types';

/** КОНЦЕПТУАЛЬНЫЙ учебный сценарий изменений по зонам. Не результат обследования и не предложение реальных работ. */
export interface ZonePlan { changes: LText[]; results: LText[] }

export const ZONE_PLANS: Record<string, ZonePlan> = {
  'experimental-field': {
    changes: [
      { ru: 'Огородить и обозначить знаками светлые нарушенные участки, где в пробах найдены максимумы Cs-137 и Sr-90.', en: 'Fence and sign the bright disturbed areas where soil samples showed Cs-137 and Sr-90 maxima.' },
      { ru: 'Восстановить степной покров (ковыль, типчак) на остальных открытых участках, чтобы закрепить почву.', en: 'Restore steppe cover (feather grass, fescue) on the remaining open ground to hold the soil.' },
      { ru: 'Поставить посты наблюдения за гамма-фоном и ежегодно отбирать пробы почвы.', en: 'Set up gamma-background observation posts and take soil samples every year.' },
    ],
    results: [
      { ru: 'Нет случайного доступа к участкам с максимумами активности.', en: 'No accidental access to areas with activity maxima.' },
      { ru: 'Меньше пыли и выноса частиц с открытой почвы.', en: 'Less dust and particle transport from open soil.' },
      { ru: 'Ряд измерений, по которому видно, помогли ли меры.', en: 'A measurement series showing whether the measures worked.' },
    ],
  },
  degelen: {
    changes: [
      { ru: 'Обозначить и закрыть участки вокруг туннелей и водотоков из них.', en: 'Mark and close the areas around tunnels and the watercourses emerging from them.' },
      { ru: 'Закрепить склоны и наносы вдоль водотоков травяным покровом и водоотводом.', en: 'Stabilize slopes and sediments along watercourses with grass cover and drainage.' },
      { ru: 'Регулярно проверять воду ручьёв, колодцев и скважин.', en: 'Regularly test water from streams, wells and boreholes.' },
    ],
    results: [
      { ru: 'Меньше смыва мелкозернистых частиц, в которых накапливаются радионуклиды.', en: 'Less washout of fine particles where radionuclides accumulate.' },
      { ru: 'Понятно, какие источники воды можно использовать, а какие нет.', en: 'Clear picture of which water sources can be used and which cannot.' },
      { ru: 'Склоны Дегелена остаются под контролем, а не размываются.', en: 'Degelen slopes stay controlled instead of eroding.' },
    ],
  },
  balapan: {
    changes: [
      { ru: 'Огородить участки у Атомного озера и скважин с высокой активностью.', en: 'Fence the areas by the Atomic Lake and boreholes with high activity.' },
      { ru: 'Создать вокруг водоёма береговую полосу из местных трав и кустарников.', en: 'Create a shore belt of native grasses and shrubs around the water body.' },
      { ru: 'Следить за тритием в подземных водах и за водой озера.', en: 'Monitor tritium in groundwater and lake water.' },
    ],
    results: [
      { ru: 'Берег держится растительностью, меньше выноса частиц в воду.', en: 'Vegetation holds the shore; less particle transport into the water.' },
      { ru: 'Видно, как меняется тритий в подземных водах.', en: 'Visible dynamics of tritium in groundwater.' },
      { ru: 'Люди и скот не заходят на участки с максимумами.', en: 'People and livestock stay out of areas with maxima.' },
    ],
  },
  'sary-uzen': {
    changes: [
      { ru: 'Приоритет восстановления: участок остаётся в классе Poor по RSEI, поэтому усиливаем степной покров на допустимых землях.', en: 'Recovery priority: the area stays in the Poor RSEI class, so steppe cover is strengthened on permitted land.' },
      { ru: 'Защитить склоны от эрозии и закрыть доступ к точкам с максимумом трития (скважина 101).', en: 'Protect slopes from erosion and close access to tritium-maximum points (borehole 101).' },
      { ru: 'Брать пробы растений и воды, сравнивать со спутниковым NDVI.', en: 'Sample plants and water and compare them with satellite NDVI.' },
    ],
    results: [
      { ru: 'Цель: подняться из класса Poor к более высоким классам RSEI (цель, а не прогноз).', en: 'Goal: move up from the Poor class to higher RSEI classes (a target, not a forecast).' },
      { ru: 'Меньше смыва почвы со склонов.', en: 'Less soil washed off the slopes.' },
      { ru: 'Наземные данные подтверждают или опровергают спутниковые индексы.', en: 'Ground data confirms or refutes the satellite indices.' },
    ],
  },
  telkem: {
    changes: [
      { ru: 'Обследовать водоёмы, донные отложения и водные растения.', en: 'Survey water bodies, bottom sediments and aquatic plants.' },
      { ru: 'Закрепить берега водоёмов береговой полосой из местных растений.', en: 'Stabilize water-body shores with a belt of native plants.' },
      { ru: 'Организовать посты наблюдения за водой и грунтом.', en: 'Set up observation posts for water and ground.' },
    ],
    results: [
      { ru: 'Понятно, как радионуклиды распределяются между водой, осадками и растениями.', en: 'Clear picture of radionuclide distribution between water, sediments and plants.' },
      { ru: 'Берега устойчивы, меньше эрозии.', en: 'Shores are stable, less erosion.' },
      { ru: 'Появляется основа для следующих решений.', en: 'A basis appears for the next decisions.' },
    ],
  },
};
