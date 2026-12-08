import type { SourceRef } from '../../types';
import { SCIENTIFIC_SOURCES } from '../scientific/sources';

export const PORTAL_SOURCES: SourceRef[] = [
  { id: 'nnc', title: 'Национальный ядерный центр РК', publisher: 'NNC RK', url: 'https://www.nnc.kz/' },
  { id: 'ctbto', title: 'CTBTO', publisher: 'CTBTO', url: 'https://www.ctbto.org/' },
  { id: 'iaea', title: 'IAEA', publisher: 'IAEA', url: 'https://www.iaea.org/' },
  { id: 'nasa-eo', title: 'NASA Earth Observatory', publisher: 'NASA', url: 'https://earthobservatory.nasa.gov/' },
  { id: 'copernicus', title: 'Copernicus Data Space', publisher: 'ESA / EU', url: 'https://dataspace.copernicus.eu/' },
  { id: 'usgs', title: 'USGS EarthExplorer', publisher: 'USGS', url: 'https://earthexplorer.usgs.gov/' },
  { id: 'sentinelhub', title: 'Sentinel Hub', publisher: 'Sinergise / Planet', url: 'https://www.sentinel-hub.com/' },
];

export const SOURCES: SourceRef[] = [...SCIENTIFIC_SOURCES, ...PORTAL_SOURCES];

export const sourceById = (id: string) => SOURCES.find((s) => s.id === id);
