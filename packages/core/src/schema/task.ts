export interface TaskIntent {
  raw: string;
  intent:
    | "bugfix"
    | "feature"
    | "refactor"
    | "performance"
    | "test"
    | "docs"
    | "unknown";
  domains: string[];
  operations: string[];
  riskLevel: "low" | "medium" | "high";
}
