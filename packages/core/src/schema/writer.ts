import fs from "fs";
import path from "path";
import {
  Versioned
} from "./types";
import { RepoContextIndex } from ".";


const CONTEXT_DIR = ".repo-context";

const FILE_MAP: Record<keyof RepoContextIndex, string> = {
  meta: "meta.json",
  files: "files.json",
  modules: "modules.json",
  dependencies: "dependencies.json",
  architecture: "architecture.json",
  conventions: "conventions.json",
  entrypoints: "entrypoints.json",
  risks: "risks.json",
  glossary: "glossary.json"
};

/**
 * Ensure directory exists
 */
function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Deterministic JSON stringify:
 * - stable key order
 * - 2-space indentation
 */
function stableStringify(obj: unknown): string {
  return JSON.stringify(sortObject(obj), null, 2);
}

/**
 * Recursively sort object keys
 */
function sortObject(value: any): any {
  if (Array.isArray(value)) {
    return value.map(sortObject);
  }

  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .reduce<Record<string, any>>((acc, key) => {
        acc[key] = sortObject(value[key]);
        return acc;
      }, {});
  }

  return value;
}

/**
 * Atomic write to avoid partial context corruption
 */
function writeFileAtomic(filePath: string, content: string) {
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, content, "utf-8");
  fs.renameSync(tmpPath, filePath);
}

/**
 * Attach versioning metadata
 */
function withVersion<T extends object>(
  data: T,
  pakkaVersion: string
): T & Versioned {
  return {
    ...data,
    pakkaVersion,
    generatedAt: new Date().toISOString()
  };
}

/**
 * Main writer
 */
export function writeRepoContext(
  rootDir: string,
  context: RepoContextIndex,
  pakkaVersion = "0.1.0"
) {
  const outDir = path.join(rootDir, CONTEXT_DIR);
  ensureDir(outDir);

  for (const [key, fileName] of Object.entries(FILE_MAP)) {
    const data = (context as any)[key];

    if (!data) {
      throw new Error(`Missing context section: ${key}`);
    }

    const payload =
      key === "meta"
        ? withVersion(data, pakkaVersion)
        : data;

    const json = stableStringify(payload);
    const filePath = path.join(outDir, fileName);

    writeFileAtomic(filePath, json);
  }
}
