/** Слои сценария AFTER. Все геометрии берутся из классификации реального снимка и DEM (см. classify.ts). */
export interface SceneLayers { vegetation: boolean; shore: boolean; restricted: boolean; soil: boolean; monitoring: boolean }
export type OverlayLayers = SceneLayers;

/** Порог уклона для противоэрозионной защиты, градусы. */
export const SLOPE_DEG = 6;
