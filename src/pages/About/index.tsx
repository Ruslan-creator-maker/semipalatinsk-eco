import { useAppStore } from '../../store/useAppStore';

export default function About() {
  const ru = useAppStore((s) => s.lang) === 'ru';
  return (
    <div className="h-full overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-3xl space-y-5 text-xs leading-relaxed">
        <h1 className="text-lg font-semibold">SEMIPALATINSK — ECO RESTORATION PROJECT</h1>
        <p className="text-muted">
          {ru
            ? 'Образовательный геоэкологический проект: интерактивная карта Семипалатинского испытательного полигона, исследуемые зоны и концепция восстановления.'
            : 'Educational geo-ecological project: interactive map of the Semipalatinsk Test Site, research areas and a restoration concept.'}
        </p>
        <section>
          <div className="label mb-1">{ru ? 'Данные карты' : 'Map data'}</div>
          <ul className="list-inside list-disc space-y-1 text-muted">
            <li>{ru ? 'Спутник: Esri World Imagery (с указанием авторства).' : 'Satellite: Esri World Imagery (attributed).'}</li>
            <li>{ru ? 'Рельеф и 3D: Terrain Tiles on AWS (открытые DEM-источники).' : 'Terrain and 3D: Terrain Tiles on AWS (open DEM sources).'}</li>
            <li>{ru ? 'Улицы: OpenStreetMap contributors.' : 'Streets: OpenStreetMap contributors.'}</li>
          </ul>
        </section>
        <section>
          <div className="label mb-1">{ru ? 'Ограничения текущей версии' : 'Current limitations'}</div>
          <ul className="list-inside list-disc space-y-1 text-muted">
            <li>{ru ? 'Граница полигона условная, пока не загружен достоверный GeoJSON.' : 'The test site boundary is conditional until a verified GeoJSON is loaded.'}</li>
            <li>{ru ? 'Координаты зон приблизительные и требуют проверки.' : 'Zone coordinates are approximate and require verification.'}</li>
            <li>{ru ? 'Региональные индексы (NDVI, RSEI, NDBSI) относятся к области ~84 000 км², а не к отдельным зонам.' : 'Regional indices (NDVI, RSEI, NDBSI) refer to an area of ~84,000 km², not to individual zones.'}</li>
            <li>{ru ? 'Для Дегелена зонально-специфичных данных нет: нужны отдельные исследования.' : 'No zone-specific data for Degelen: further research is required.'}</li>
            <li>{ru ? 'Значения из публикаций не означают безопасность территории для доступа или сельского хозяйства.' : 'Published values do not mean an area is safe for access or agriculture.'}</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
