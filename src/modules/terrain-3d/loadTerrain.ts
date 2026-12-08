/**
 * Реальный рельеф: Terrain Tiles on AWS (terrarium, открытые DEM-источники) + спутниковая текстура Esri World Imagery.
 * Никакой синтетической геометрии: если DEM не загрузился, бросаем ошибку, а не рисуем выдуманный рельеф.
 *
 * Область = 3x3 тайла уровня 12 (около 19 км). quality 'high' берёт DEM уровня 13 и текстуру уровня 14 (около 6 м на пиксель).
 */
const AREA_Z = 12;
const AREA_TILES = 3;
const DEM_URL = (z: number, x: number, y: number) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const SAT_URL = (z: number, x: number, y: number) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;

export type TerrainQuality = 'normal' | 'high';

export interface TerrainData {
  width: number;
  height: number;
  heights: Float32Array;
  groundSizeM: number;
  minH: number;
  maxH: number;
  satCanvas: HTMLCanvasElement | null;
  /** положение центра зоны внутри области, доли 0..1 (x вправо, y вниз/на юг) */
  centerFrac: { x: number; y: number };
}

function lonLatToTile(lng: number, lat: number, z: number) {
  const n = 2 ** z;
  const latR = (lat * Math.PI) / 180;
  return { x: ((lng + 180) / 360) * n, y: ((1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2) * n };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Tile failed: ${url}`));
    img.src = url;
  });
}

export async function loadTerrain(lng: number, lat: number, quality: TerrainQuality = 'normal'): Promise<TerrainData> {
  const t = lonLatToTile(lng, lat, AREA_Z);
  const x0 = Math.floor(t.x - AREA_TILES / 2);
  const y0 = Math.floor(t.y - AREA_TILES / 2);

  const demZ = AREA_Z + (quality === 'high' ? 1 : 0);
  const satZ = demZ + 1;
  const fd = 2 ** (demZ - AREA_Z); // тайлов DEM на один тайл области по стороне
  const fs = 2 ** (satZ - AREA_Z);
  const demN = AREA_TILES * fd;
  const satN = AREA_TILES * fs;
  const px = 256 * demN;

  // --- DEM ---
  const demCanvas = document.createElement('canvas');
  demCanvas.width = px; demCanvas.height = px;
  const dctx = demCanvas.getContext('2d', { willReadFrequently: true });
  if (!dctx) throw new Error('Canvas 2D unavailable');
  const jobs: Promise<void>[] = [];
  for (let i = 0; i < demN; i++) for (let j = 0; j < demN; j++) {
    jobs.push(loadImage(DEM_URL(demZ, x0 * fd + j, y0 * fd + i)).then((img) => { dctx.drawImage(img, j * 256, i * 256); }));
  }
  await Promise.all(jobs); // любая ошибка DEM-тайла = ошибка загрузки рельефа
  const rgba = dctx.getImageData(0, 0, px, px).data;
  const heights = new Float32Array(px * px);
  let minH = Infinity, maxH = -Infinity;
  for (let k = 0; k < px * px; k++) {
    const h = rgba[k * 4] * 256 + rgba[k * 4 + 1] + rgba[k * 4 + 2] / 256 - 32768;
    heights[k] = h;
    if (h < minH) minH = h;
    if (h > maxH) maxH = h;
  }

  // --- спутниковая текстура (необязательна) ---
  let satCanvas: HTMLCanvasElement | null = null;
  try {
    const c = document.createElement('canvas');
    c.width = 256 * satN; c.height = 256 * satN;
    const sctx = c.getContext('2d');
    if (sctx) {
      const results = await Promise.allSettled(
        Array.from({ length: satN * satN }, (_, k) => {
          const i = Math.floor(k / satN), j = k % satN;
          return loadImage(SAT_URL(satZ, x0 * fs + j, y0 * fs + i)).then((img) => sctx.drawImage(img, j * 256, i * 256));
        }),
      );
      if (results.some((r) => r.status === 'fulfilled')) satCanvas = c;
    }
  } catch { satCanvas = null; }

  const centerLat = Math.atan(Math.sinh(Math.PI * (1 - (2 * (y0 + AREA_TILES / 2)) / 2 ** AREA_Z)));
  const groundSizeM = (AREA_TILES * 40075016.686 * Math.cos(centerLat)) / 2 ** AREA_Z;

  return {
    width: px, height: px, heights, groundSizeM, minH, maxH, satCanvas,
    centerFrac: { x: (t.x - x0) / AREA_TILES, y: (t.y - y0) / AREA_TILES },
  };
}
