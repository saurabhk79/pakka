import fs from "fs";
import path from "path";
import fg from "fast-glob";

export interface ScannedFile {
  path: string;
  size: number;
  isEntrypoint: boolean;
}

export interface ScanOptions {
  rootDir: string;
  extensions: string[];
  ignore?: string[];
}

const DEFAULT_IGNORES = [
  "**/node_modules/**",
  "**/.git/**",
  "**/.repo-context/**",
  "**/dist/**",
  "**/build/**"
];

export async function scanFileSystem(
  options: ScanOptions
): Promise<ScannedFile[]> {
  const { rootDir, extensions, ignore = [] } = options;

  const patterns = extensions.map(ext => `**/*${ext}`);

  const entries = await fg(patterns, {
    cwd: rootDir,
    ignore: [...DEFAULT_IGNORES, ...ignore],
    dot: false,
    onlyFiles: true
  });

  return entries.map(relativePath => {
    const fullPath = path.join(rootDir, relativePath);
    const stat = fs.statSync(fullPath);

    return {
      path: normalizePath(relativePath),
      size: stat.size,
      isEntrypoint: isEntrypointFile(relativePath)
    };
  });
}

/**
 * Normalize paths for stable IDs
 */
function normalizePath(p: string): string {
  return p.replace(/\\/g, "/");
}

/**
 * Heuristic entrypoint detection (cheap + deterministic)
 */
function isEntrypointFile(filePath: string): boolean {
  return (
    filePath.endsWith("index.ts") ||
    filePath.endsWith("index.tsx") ||
    filePath.endsWith("main.ts") ||
    filePath.endsWith("server.ts") ||
    filePath.endsWith("app.ts")
  );
}
