import { Versioned } from "./types";

export interface MetaInput {
  repoName: string;
  rootDir: string;
  language: "typescript";
  frameworks: string[];
  packageManager: "npm" | "yarn" | "pnpm" | "unknown";
}

export interface RepoMeta extends MetaInput, Versioned {}
