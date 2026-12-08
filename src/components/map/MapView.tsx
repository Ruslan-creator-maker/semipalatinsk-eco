import { useEffect, useRef, useState } from 'react';
import maplibregl, { type GeoJSONSource, type Map as MLMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { buildStyle, INITIAL_VIEW } from '../../modules/geospatial/style';
import { CONDITIONAL_BOUNDARY } from '../../data/boundaries/polygon';
import { ZONES, zoneById } from '../../data/zones';
import { useAppStore } from '../../store/useAppStore';
import { useT } from '../../i18n';
import MapControls from './MapControls';
import type { BoundaryData } from '../../types';

async function loadBoundary(map: MLMap) {
  let data: BoundaryData = CONDITIONAL_BOUNDARY;
  let source: 'conditional' | 'file' = 'conditional';
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}geojson/boundary.geojson`);
    if (res.ok && (res.headers.get('content-type') || '').includes('json')) {
      const json = await res.json();
      if (json?.type === 'FeatureCollection') { data = json; source = 'file'; }
      else if (json?.type === 'Feature') { data = { type: 'FeatureCollection', features: [json] }; source = 'file'; }
    }
  } catch { /* остаётся условная геометрия */ }
  (map.getSource('boundary') as GeoJSONSource | undefined)?.setData(data);
  useAppStore.getState().setBoundarySource(source);
}

export default function MapView() {
  const t = useT();
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef<{ id: string; el: HTMLElement; marker: maplibregl.Marker }[]>([]);
  const [map, setMap] = useState<MLMap | null>(null);
  const [ready, setReady] = useState(false);
  const [tileError, setTileError] = useState(false);
  const [cursor, setCursor] = useState<[number, number] | null>(null);

  const { baseMap, setBaseMap, is3D, layers, selectedZoneId, focusNonce, focusZone, lang, presentation } = useAppStore();

  // init
  useEffect(() => {
    if (!container.current) return;
    const m = new maplibregl.Map({
      container: container.current,
      style: buildStyle(),
      center: INITIAL_VIEW.center,
      zoom: INITIAL_VIEW.zoom,
      maxPitch: 80,
      attributionControl: { compact: true },
    });
    m.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-right');
    m.on('load', () => { setReady(true); void loadBoundary(m); });
    m.on('mousemove', (e) => setCursor([e.lngLat.lng, e.lngLat.lat]));
    m.on('error', (e) => {
      const sid = (e as unknown as { sourceId?: string }).sourceId;
      if (sid === 'esri') setTileError(true);
    });
    setMap(m);
    return () => { m.remove(); setMap(null); setReady(false); };
  }, []);

  // базовая подложка
  useEffect(() => {
    if (!map || !ready) return;
    (['satellite', 'terrain', 'streets'] as const).forEach((id) =>
      map.setLayoutProperty(`base-${id}`, 'visibility', id === baseMap ? 'visible' : 'none'));
    if (baseMap !== 'satellite') setTileError(false);
  }, [map, ready, baseMap]);

  // слои
  useEffect(() => {
    if (!map || !ready) return;
    const vis = (v: boolean) => (v ? 'visible' : 'none');
    map.setLayoutProperty('boundary-fill', 'visibility', vis(layers.boundary));
    map.setLayoutProperty('boundary-line', 'visibility', vis(layers.boundary));
    map.setLayoutProperty('hillshade', 'visibility', vis(layers.hillshade));
  }, [map, ready, layers]);

  // 2D / 3D (реальный DEM через MapLibre terrain)
  useEffect(() => {
    if (!map || !ready) return;
    if (is3D) {
      map.setTerrain({ source: 'dem-terrain', exaggeration: 1.4 });
      map.easeTo({ pitch: 60, duration: 1200 });
    } else {
      map.easeTo({ pitch: 0, bearing: 0, duration: 800 });
      map.once('moveend', () => { if (!useAppStore.getState().is3D) map.setTerrain(null); });
    }
  }, [map, ready, is3D]);

  // перелёт к зоне
  useEffect(() => {
    if (!map || !ready) return;
    const z = zoneById(selectedZoneId);
    if (!z) return;
    map.flyTo({ center: z.coordinates, zoom: z.zoom, pitch: useAppStore.getState().is3D ? 60 : 0, duration: 1800, essential: true });
  }, [map, ready, selectedZoneId, focusNonce]);

  // маркеры зон (DOM, чтобы поддерживать кириллицу без glyph-серверов)
  useEffect(() => {
    if (!map) return;
    markers.current = ZONES.map((z) => {
      const el = document.createElement('button');
      el.className = 'zone-marker';
      const dot = document.createElement('span'); dot.className = 'zone-dot';
      const label = document.createElement('span'); label.className = 'zone-label'; label.textContent = z.name[lang];
      el.append(dot, label);
      el.addEventListener('click', (ev) => { ev.stopPropagation(); focusZone(z.id); });
      const marker = new maplibregl.Marker({ element: el, anchor: 'left' }).setLngLat(z.coordinates).addTo(map);
      return { id: z.id, el, marker };
    });
    return () => { markers.current.forEach((m) => m.marker.remove()); markers.current = []; };
  }, [map, lang, focusZone]);

  useEffect(() => {
    markers.current.forEach(({ id, el }) => {
      el.classList.toggle('is-active', id === selectedZoneId);
      el.style.display = layers.zones ? '' : 'none';
    });
  }, [map, lang, selectedZoneId, layers.zones]);

  // карта пересчитывает размер при смене режима презентации
  useEffect(() => { map?.resize(); }, [map, presentation]);

  return (
    <div className="absolute inset-0">
      <div ref={container} className="h-full w-full" />

      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink-950 text-sm text-muted">
          <Loader2 className="animate-spin" size={16} /> {t('loading')}
        </div>
      )}

      {tileError && baseMap === 'satellite' && (
        <div className="panel absolute left-1/2 top-3 z-30 flex -translate-x-1/2 items-center gap-3 border-amber/50 px-3 py-2 text-xs">
          <AlertTriangle size={14} className="text-amber" />
          <span>{t('error.tiles')}</span>
          <button className="btn" onClick={() => setBaseMap('streets')}>{t('error.switch')}</button>
        </div>
      )}

      <div className={`absolute top-3 z-20 transition-all ${selectedZoneId && !presentation ? 'right-3 md:right-[26.5rem]' : 'right-3'}`}>
        <MapControls map={map} />
      </div>

      {cursor && (
        <div className="panel absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 px-2.5 py-1 font-mono text-[11px] text-muted md:block">
          {t('map.cursor')}: {cursor[1].toFixed(4)}° N, {cursor[0].toFixed(4)}° E
        </div>
      )}
    </div>
  );
}
