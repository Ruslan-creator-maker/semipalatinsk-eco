import type { TerrainData } from './loadTerrain';
import type { SceneMasks } from './classify';
import type { SceneLayers } from './overlay';

type RGBA = [number, number, number, number];

function paint(n: number, fn: (p: number, x: number, y: number) => RGBA | null): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = n; c.height = n;
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  const img = ctx.createImageData(n, n);
  for (let p = 0; p < n * n; p++) {
    const y = (p / n) | 0, x = p - y * n;
    const v = fn(p, x, y);
    if (v) { img.data[p * 4] = v[0]; img.data[p * 4 + 1] = v[1]; img.data[p * 4 + 2] = v[2]; img.data[p * 4 + 3] = v[3]; }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

const noise = (x: number, y: number) => 0.5 + 0.35 * Math.sin(x * 0.045) * Math.cos(y * 0.038) + 0.15 * Math.sin(x * 0.11 + y * 0.07);

/** Текстура AFTER: реальный снимок плюс сценарий изменений на найденных объектах. */
export function buildAfterCanvas(data: TerrainData, masks: SceneMasks, layers: SceneLayers): HTMLCanvasElement {
  const S = data.satCanvas ? data.satCanvas.width : 1536;
  const canvas = document.createElement('canvas');
  canvas.width = S; canvas.height = S;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  if (data.satCanvas) ctx.drawImage(data.satCanvas, 0, 0);
  else { ctx.fillStyle = '#6b6149'; ctx.fillRect(0, 0, S, S); }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const n = masks.n;
  const put = (c: HTMLCanvasElement) => ctx.drawImage(c, 0, 0, S, S);

  if (layers.vegetation) put(paint(n, (p, x, y) => (masks.veg[p] ? [78, 142, 58, Math.round(120 + 90 * noise(x, y))] : null)));
  if (layers.shore) put(paint(n, (p) => (masks.shore[p] ? [30, 110, 50, 215] : null)));
  if (layers.soil) put(paint(n, (p, x, y) => (masks.slope[p] ? [235, 192, 60, ((x - y) & 7) < 3 ? 215 : 100] : null)));
  if (layers.restricted) {
    put(paint(n, (p, x, y) => {
      if (!masks.restricted[p]) return null;
      const edge = x === 0 || y === 0 || x === n - 1 || y === n - 1 || !masks.restricted[p - 1] || !masks.restricted[p + 1] || !masks.restricted[p - n] || !masks.restricted[p + n];
      if (edge) return [255, 120, 108, 255];
      return [205, 70, 64, ((x + y) & 7) < 4 ? 200 : 105];
    }));
  }
  return canvas;
}
