import { ID } from "./types";

export interface RiskHotspot {
  id: ID;
  reason: string;
  files: ID[];
  severity: "low" | "medium" | "high";
}

export interface RisksContext {
  hotspots: RiskHotspot[];
}
