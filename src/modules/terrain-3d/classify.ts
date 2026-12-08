import type { TerrainData } from './loadTerrain';
import { SLOPE_DEG } from './overlay';

/**
 * Приблизительное дешифрирование реального спутникового снимка по цвету и уклону из DEM.
 * Это НЕ обследование: тёмные плоские участки считаются водой, светлые малонасыщенные компактные пятна считаются
 * голыми или нарушенными участками (карьеры, солончаки, кратеры). Всё остальное считается степью.
 */
export const GRID = 768;

export interface Comp { id: number; cx: number; cy: number; areaPx: number }
export interface SceneMasks {
  n: number;
  hasImagery: boolean;
  water: Uint8Array;
  shore: Uint8Array;
  restricted: Uint8Array;
  slope: Uint8Array;
  veg: Uint8Array;
  restrictedComps: Comp[];
  waterComps: Comp[];
  stats: { areaKm2: number; vegKm2: number; shoreKm2: number; restrictedKm2: number; slopeKm2: number; waterKm2: number; restrictedCount: number; waterCount: number };
}

function components(raw: Uint8Array, n: number, minPx: number, minFill: number, minSide: number) {
  const out = new Uint8Array(n * n);
  const seen = new Uint8Array(n * n);
  const stack = new Int32Array(n * n);
  const comps: Comp[] = [];
  for (let s = 0; s < n * n; s++) {
    if (!raw[s] || seen[s]) continue;
    let sp = 0;
    stack[sp++] = s; seen[s] = 1;
    const members: number[] = [];
    let minX = n, maxX = 0, minY = n, maxY = 0, sx = 0, sy = 0;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const y = (p / n) | 0, x = p - y * n;
      if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
      sx += x; sy += y;
      if (x > 0 && raw[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < n - 1 && raw[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (y > 0 && raw[p - n] && !seen[p - n]) { seen[p - n] = 1; stack[sp++] = p - n; }
      if (y < n - 1 && raw[p + n] && !seen[p + n]) { seen[p + n] = 1; stack[sp++] = p + n; }
    }
    const area = members.length;
    const bw = maxX - minX + 1, bh = maxY - minY + 1;
    if (area >= minPx && Math.min(bw, bh) >= minSide && area / (bw * bh) >= minFill) {
      for (const m of members) out[m] = 1;
      comps.push({ id: comps.length + 1, cx: sx / area, cy: sy / area, areaPx: area });
    }
  }
  return { mask: out, comps };
}

function dilate(src: Uint8Array, n: number, r: number) {
  if (r <= 0) return src.slice();
  const tmp = new Uint8Array(n * n);
  const out = new Uint8Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0;
    for (let k = -r; k <= r; k++) { const xx = x + k; if (xx >= 0 && xx < n && src[y * n + xx]) { v = 1; break; } }
    tmp[y * n + x] = v;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0;
    for (let k = -r; k <= r; k++) { const yy = y + k; if (yy >= 0 && yy < n && tmp[yy * n + x]) { v = 1; break; } }
    out[y * n + x] = v;
  }
  return out;
}

/** rgbaOverride нужен только для тестов: массив RGBA размера GRID*GRID*4. */
export function classifyScene(data: TerrainData, rgbaOverride?: Uint8ClampedArray): SceneMasks {
  const n = GRID;
  const { width: W, height: H, heights, groundSizeM } = data;
  const pixM = groundSizeM / n;

  // высоты на сетке маски и уклон
  const hs = new Float32Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const sy = Math.round((i * (H - 1)) / (n - 1)), sx = Math.round((j * (W - 1)) / (n - 1));
    hs[i * n + j] = heights[sy * W + sx];
  }
  const grad = new Float32Array(n * n);
  for (let i = 1; i < n - 1; i++) for (let j = 1; j < n - 1; j++) {
    const dzdx = (hs[i * n + j + 1] - hs[i * n + j - 1]) / (2 * pixM);
    const dzdy = (hs[(i + 1) * n + j] - hs[(i - 1) * n + j]) / (2 * pixM);
    grad[i * n + j] = Math.hypot(dzdx, dzdy);
  }
  const slopeThr = Math.tan((SLOPE_DEG * Math.PI) / 180);
  const flatThr = Math.tan((3 * Math.PI) / 180);

  // снимок на сетке маски
  let rgba: Uint8ClampedArray | null = rgbaOverride ?? null;
  if (!rgba && data.satCanvas) {
    const c = document.createElement('canvas');
    c.width = n; c.height = n;
    const cx = c.getContext('2d', { willReadFrequently: true });
    if (cx) {
      cx.imageSmoothingQuality = 'high';
      cx.drawImage(data.satCanvas, 0, 0, n, n);
      rgba = cx.getImageData(0, 0, n, n).data;
    }
  }

  const waterRaw = new Uint8Array(n * n);
  const bareRaw = new Uint8Array(n * n);
  if (rgba) {
    for (let p = 0; p < n * n; p++) {
      const r = rgba[p * 4], g = rgba[p * 4 + 1], b = rgba[p * 4 + 2];
      const v = (r + g + b) / 3;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const sat = (mx - mn) / (mx + 1);
      if (v < 100 && b >= r * 0.85 && g >= r * 0.9 && grad[p] < flatThr) waterRaw[p] = 1;
      else if (v > 155 && sat < 0.25) bareRaw[p] = 1;
    }
  }
  const water = components(waterRaw, n, 30, 0.2, 4);
  const bare = components(bareRaw, n, 40, 0.3, 6);

  const restricted = dilate(bare.mask, n, 3);
  const keepClear = dilate(restricted, n, 6);
  const shoreRaw = dilate(water.mask, n, 7);

  const shore = new Uint8Array(n * n);
  const slope = new Uint8Array(n * n);
  const veg = new Uint8Array(n * n);
  for (let p = 0; p < n * n; p++) {
    if (water.mask[p] || restricted[p]) { continue; }
    if (shoreRaw[p]) { shore[p] = 1; continue; }
    if (grad[p] > slopeThr) { slope[p] = 1; continue; }
    if (!keepClear[p]) veg[p] = 1;
  }

  const px = (pixM / 1000) ** 2;
  const sum = (m: Uint8Array) => { let c = 0; for (let p = 0; p < m.length; p++) c += m[p]; return c * px; };
  return {
    n, hasImagery: Boolean(rgba),
    water: water.mask, shore, restricted, slope, veg,
    restrictedComps: bare.comps, waterComps: water.comps,
    stats: {
      areaKm2: (groundSizeM / 1000) ** 2,
      vegKm2: sum(veg), shoreKm2: sum(shore), restrictedKm2: sum(restricted), slopeKm2: sum(slope), waterKm2: sum(water.mask),
      restrictedCount: bare.comps.length, waterCount: water.comps.length,
    },
  };
}
