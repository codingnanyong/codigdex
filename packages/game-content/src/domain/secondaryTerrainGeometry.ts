import { platformEngineerOutlines } from "./secondaryTerrain/platform-engineer";
import { fullstackEngineerOutlines } from "./secondaryTerrain/fullstack-engineer";
import { mlDeveloperOutlines } from "./secondaryTerrain/ml-developer";
import { mlopsEngineerOutlines } from "./secondaryTerrain/mlops-engineer";
import { analyticsEngineerOutlines } from "./secondaryTerrain/analytics-engineer";

/** Visual trace of each painted island, in 960 x 540 map coordinates. */
export const SECONDARY_TERRAIN_OUTLINES = {
  "platform-engineer": platformEngineerOutlines,
  "fullstack-engineer": fullstackEngineerOutlines,
  "ml-developer": mlDeveloperOutlines,
  "mlops-engineer": mlopsEngineerOutlines,
  "analytics-engineer": analyticsEngineerOutlines,
} as const;
