import { create } from 'zustand';
import type { Lang } from '../types';

export type BaseMap = 'satellite' | 'terrain' | 'streets';
export type Section = 'map' | 'research' | 'restoration' | 'about';
export type EcoTab = 'vegetation' | 'soil' | 'erosion' | 'radiation' | 'quality';
export interface LayerState { boundary: boolean; zones: boolean; hillshade: boolean }

interface AppState {
  lang: Lang;
  section: Section;
  selectedZoneId: string | null;
  focusNonce: number;
  baseMap: BaseMap;
  is3D: boolean;
  layers: LayerState;
  leftOpen: boolean;
  presentation: boolean;
  boundarySource: 'conditional' | 'file';
  planZoneId: string | null;
  openPlan: (zoneId: string) => void;
  closePlan: () => void;
  sourcesOpen: boolean;
  sourcesFilter: string[] | null;
  sourcesFocus: string | null;
  openSources: (filter?: string[] | null, focus?: string | null) => void;
  closeSources: () => void;
  view3DZoneId: string | null;
  view3DMeasure: string | null;
  open3D: (zoneId: string, measure?: string | null) => void;
  close3D: () => void;
  ecoOpen: boolean;
  ecoZoneId: string | null;
  ecoTab: EcoTab;
  openEco: (zoneId: string | null, tab?: EcoTab) => void;
  closeEco: () => void;
  setEcoTab: (t: EcoTab) => void;
  setEcoZone: (id: string | null) => void;
  setLang: (l: Lang) => void;
  setSection: (s: Section) => void;
  focusZone: (id: string) => void;
  clearZone: () => void;
  explore3D: () => void;
  setBaseMap: (b: BaseMap) => void;
  set3D: (v: boolean) => void;
  toggleLayer: (k: keyof LayerState) => void;
  setLeftOpen: (v: boolean) => void;
  setPresentation: (v: boolean) => void;
  setBoundarySource: (s: 'conditional' | 'file') => void;
}

export const useAppStore = create<AppState>()((set) => ({
  lang: 'ru',
  section: 'map',
  selectedZoneId: null,
  focusNonce: 0,
  baseMap: 'satellite',
  is3D: false,
  layers: { boundary: true, zones: true, hillshade: false },
  leftOpen: typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  presentation: false,
  boundarySource: 'conditional',
  planZoneId: null,
  openPlan: (planZoneId) => set({ planZoneId }),
  closePlan: () => set({ planZoneId: null }),
  sourcesOpen: false,
  sourcesFilter: null,
  sourcesFocus: null,
  openSources: (filter = null, focus = null) => set({ sourcesOpen: true, sourcesFilter: filter, sourcesFocus: focus }),
  closeSources: () => set({ sourcesOpen: false }),
  view3DZoneId: null,
  view3DMeasure: null,
  open3D: (view3DZoneId, measure = null) => set({ view3DZoneId, view3DMeasure: measure }),
  close3D: () => set({ view3DZoneId: null, view3DMeasure: null }),
  ecoOpen: false,
  ecoZoneId: null,
  ecoTab: 'vegetation',
  openEco: (ecoZoneId, tab) => set((s) => ({ ecoOpen: true, ecoZoneId, ecoTab: tab ?? s.ecoTab })),
  closeEco: () => set({ ecoOpen: false }),
  setEcoTab: (ecoTab) => set({ ecoTab }),
  setEcoZone: (ecoZoneId) => set({ ecoZoneId }),
  setLang: (lang) => set({ lang }),
  setSection: (section) => set({ section }),
  focusZone: (id) => set((s) => ({ selectedZoneId: id, focusNonce: s.focusNonce + 1, leftOpen: window.innerWidth >= 768 ? s.leftOpen : false })),
  clearZone: () => set({ selectedZoneId: null }),
  explore3D: () => set((s) => ({ is3D: true, focusNonce: s.focusNonce + 1 })),
  setBaseMap: (baseMap) => set({ baseMap }),
  set3D: (is3D) => set({ is3D }),
  toggleLayer: (k) => set((s) => ({ layers: { ...s.layers, [k]: !s.layers[k] } })),
  setLeftOpen: (leftOpen) => set({ leftOpen }),
  setPresentation: (presentation) => set({ presentation }),
  setBoundarySource: (boundarySource) => set({ boundarySource }),
}));
