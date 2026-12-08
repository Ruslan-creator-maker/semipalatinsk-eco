import type { ConfirmedProblem, EvidenceType, Measurement } from '../../types/scientific';
import { CONFIRMED_PROBLEMS } from './confirmedProblems';
import { ECOLOGICAL_MEASUREMENTS } from './ecologicalIndicators';
import { SOIL_MEASUREMENTS } from './soilMeasurements';
import { VEGETATION_MEASUREMENTS } from './vegetationMeasurements';
import { WATER_RESEARCH } from './waterResearch';

export * from './ecologicalIndicators';
export * from './soilMeasurements';
export * from './vegetationMeasurements';
export * from './radiationMonitoring';
export * from './waterResearch';
export * from './soilProfile';
export * from './confirmedProblems';

export const ALL_MEASUREMENTS: Measurement[] = [...ECOLOGICAL_MEASUREMENTS, ...SOIL_MEASUREMENTS, ...VEGETATION_MEASUREMENTS];

export function problemsForZone(zoneId: string): { zone: ConfirmedProblem[]; general: ConfirmedProblem[] } {
  return {
    zone: CONFIRMED_PROBLEMS.filter((p) => p.zoneId === zoneId),
    general: CONFIRMED_PROBLEMS.filter((p) => p.zoneId === 'general'),
  };
}

/** Число документированных находок по зоне (запись data-not-available не считается). */
export function findingsCount(zoneId: string): number {
  return CONFIRMED_PROBLEMS.filter((p) => p.zoneId === zoneId && p.evidenceStatus !== 'data-not-available').length;
}

export function evidenceTypesForZone(zoneId: string): EvidenceType[] {
  const types = new Set<EvidenceType>(CONFIRMED_PROBLEMS.filter((p) => p.zoneId === zoneId).map((p) => p.evidenceStatus));
  return Array.from(types);
}

export function sourceIdsForZone(zoneId: string): string[] {
  const ids = new Set<string>();
  CONFIRMED_PROBLEMS.filter((p) => p.zoneId === zoneId).forEach((p) => p.sourceIds.forEach((s) => ids.add(s)));
  WATER_RESEARCH.filter((w) => w.zoneId === zoneId).forEach((w) => ids.add(w.sourceId));
  return Array.from(ids);
}
