import { useEffect, useState } from 'react';

/** Файл public/data/zone-indicators.json создаётся скриптом docs/gee-zone-ndvi.js (реальные расчёты по Landsat). */
export interface ZoneIndicatorsFile {
  generated: string;
  method: string;
  radiusKm: number;
  zones: Record<string, { ndvi?: Record<string, number> }>;
}

let cache: Promise<ZoneIndicatorsFile | null> | null = null;
function load() {
  if (!cache) {
    cache = fetch(`${import.meta.env.BASE_URL}data/zone-indicators.json`)
      .then(async (r) => {
        if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return null;
        const j = await r.json();
        return j && j.zones ? (j as ZoneIndicatorsFile) : null;
      })
      .catch(() => null);
  }
  return cache;
}

export function useZoneIndicators() {
  const [d, setD] = useState<ZoneIndicatorsFile | null>(null);
  useEffect(() => {
    let ok = true;
    load().then((x) => { if (ok) setD(x); });
    return () => { ok = false; };
  }, []);
  return d;
}
