import type { StyleSpecification } from 'maplibre-gl';

export const INITIAL_VIEW = { center: [78.5, 50.2] as [number, number], zoom: 7.2 };

const ESRI_IMAGERY =
  (import.meta.env.VITE_SATELLITE_TILES as string | undefined) ||
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const ESRI_ATTR =
  (import.meta.env.VITE_SATELLITE_ATTRIBUTION as string | undefined) ||
  'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community';

const TERRARIUM = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
const TERRAIN_ATTR = 'Terrain Tiles on AWS (SRTM, NASADEM and other open sources)';

export function buildStyle(): StyleSpecification {
  return {
    version: 8,
    sources: {
      esri: { type: 'raster', tiles: [ESRI_IMAGERY], tileSize: 256, maxzoom: 18, attribution: ESRI_ATTR },
      topo: {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256, maxzoom: 18, attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, USGS',
      },
      osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256, maxzoom: 19, attribution: '&copy; OpenStreetMap contributors',
      },
      'dem-terrain': { type: 'raster-dem', tiles: [TERRARIUM], tileSize: 256, maxzoom: 15, encoding: 'terrarium', attribution: TERRAIN_ATTR },
      'dem-hillshade': { type: 'raster-dem', tiles: [TERRARIUM], tileSize: 256, maxzoom: 15, encoding: 'terrarium' },
      boundary: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': '#0b0f14' } },
      { id: 'base-satellite', type: 'raster', source: 'esri' },
      { id: 'base-terrain', type: 'raster', source: 'topo', layout: { visibility: 'none' } },
      { id: 'base-streets', type: 'raster', source: 'osm', layout: { visibility: 'none' } },
      {
        id: 'hillshade', type: 'hillshade', source: 'dem-hillshade', layout: { visibility: 'none' },
        paint: { 'hillshade-exaggeration': 0.45, 'hillshade-shadow-color': '#000000', 'hillshade-highlight-color': '#ffffff' },
      },
      { id: 'boundary-fill', type: 'fill', source: 'boundary', paint: { 'fill-color': '#c25450', 'fill-opacity': 0.06 } },
      {
        id: 'boundary-line', type: 'line', source: 'boundary',
        paint: { 'line-color': '#e08b87', 'line-width': 2, 'line-dasharray': [3, 2] },
      },
    ],
  };
}
