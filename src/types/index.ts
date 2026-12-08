import type { Polygon, FeatureCollection } from 'geojson';

export type Lang = 'ru' | 'en';
export interface LText { ru: string; en: string }

export type Confidence = 'verified' | 'estimated' | 'conceptual' | 'unavailable';
export type CoordinatesStatus = 'approximate-unverified' | 'verified';

export interface Indicator {
  id: string;
  name: LText;
  value: number | null; // null = данные отсутствуют (никогда не 0)
  unit: string | null;
  date: string | null;
  source: string | null;
  confidence: Confidence;
}

export type SourceVerification = 'checked-in-source' | 'provided-by-team';

export interface SourceRef {
  id: string;
  title: string;
  publisher: string;
  url: string;
  short?: string;
  authors?: string;
  year?: number;
  doi?: string;
  extraUrls?: { label: string; url: string }[];
  /** checked-in-source: значения сверены с текстом публикации при интеграции; provided-by-team: переданы командой, не сверены. */
  verification?: SourceVerification;
}

export interface ImageryRef {
  id: string;
  kind: 'historical' | 'satellite';
  provider: string;
  date: string;
  satellite?: string;
  resolutionM?: number;
  url: string;
}

export interface RestorationMeasure {
  id: string;
  title: LText;
  description: LText;
  reason: LText;
  stage: number;
}

export interface Zone {
  id: string;
  name: LText;
  /** [lng, lat]. Пока 'approximate-unverified' — сверить с источниками. */
  coordinates: [number, number];
  coordinatesStatus: CoordinatesStatus;
  zoom: number;
  geometry: Polygon | null;
  description: LText;
  historicalContext: LText;
  /** Направления исследования, НЕ подтверждённые проблемы. */
  researchDirections: LText[];
  /** Только подтверждённые источниками проблемы. Пусто, пока источники не добавлены. */
  ecologicalIssues: LText[];
  evidence: string[];
  sources: string[]; // id из SOURCES
  imagery: ImageryRef[];
  terrainData: { status: 'none' | 'dem'; note: LText };
  restorationPlan: RestorationMeasure[];
  indicators: Indicator[];
}

export type BoundaryData = FeatureCollection;
