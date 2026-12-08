import type { BoundaryData } from '../../types';

/**
 * УСЛОВНАЯ геометрия. Это НЕ официальная граница полигона.
 * Прямоугольник нужен только как рамка обзора до появления достоверного GeoJSON.
 * Чтобы заменить: положите файл public/geojson/boundary.geojson (FeatureCollection или Feature).
 */
const W = 77.4, S = 49.5, E = 79.6, N = 50.9;

export const CONDITIONAL_BOUNDARY: BoundaryData = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { conditional: true },
      geometry: { type: 'Polygon', coordinates: [[[W, S], [E, S], [E, N], [W, N], [W, S]]] },
    },
  ],
};
