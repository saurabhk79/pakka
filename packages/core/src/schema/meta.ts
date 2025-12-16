import { Versioned } from "./types";

export interface RepoMeta extends Versioned {
  repoName: string;
  rootDir: string;
  language: "typescript";
  frameworks: string[];
  packageManager: "npm" | "yarn" | "pnpm" | "unknown";
}
