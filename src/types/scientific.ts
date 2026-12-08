import type { LText } from './index';

/** Категории данных (раздел 7 ТЗ). */
export type EvidenceType =
  | 'verified-measurement'
  | 'satellite-derived'
  | 'official-monitoring'
  | 'research-finding'
  | 'conceptual-projection'
  | 'data-not-available';

export type EcoCategory = 'vegetation' | 'soil' | 'erosion' | 'radiation' | 'quality';

export interface Measurement {
  id: string;
  indicator: string;
  label: LText;
  category: EcoCategory;
  value: number | null;
  minValue?: number;
  maxValue?: number;
  /** '<' означает, что нижняя граница опубликована как "меньше minValue". */
  minQualifier?: '<';
  unit: string;
  year: number | null;
  location: string;
  geographicScope: string;
  methodology: string;
  evidenceType: EvidenceType;
  sourceId: string;
  zoneId?: string;
  note?: LText;
}

export interface ConfirmedProblem {
  id: string;
  zoneId: string | 'general';
  title: LText;
  explanation: LText;
  location: LText;
  evidenceStatus: EvidenceType;
  sourceIds: string[];
  year: string;
}

export interface WaterFinding {
  id: string;
  zoneId: string;
  summary: LText;
  media: LText[];
  evidenceType: EvidenceType;
  sourceId: string;
  year: number;
}

export interface RsEiClass {
  id: 'poor' | 'fair' | 'moderate' | 'goodExcellent';
  label: LText;
  y2003: number;
  y2023: number;
}
