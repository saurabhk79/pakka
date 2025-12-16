import path from "path";
import { Project, SourceFile } from "ts-morph";
import {
  ID
} from "../schema/types";
import { ScannedFile } from "../fs/scanner";
import { FileContext, FilesContext } from "../schema/file";

export interface AnalyzeOptions {
  rootDir: string;
  scannedFiles: ScannedFile[];
}

function extractImports(sourceFile: SourceFile): string[] {
  return sourceFile
    .getImportDeclarations()
    .map(d => d.getModuleSpecifierValue())
    .sort();
}

function extractExports(sourceFile: SourceFile): string[] {
  const exports = new Set<string>();

  sourceFile.getExportedDeclarations().forEach((decls, name) => {
    exports.add(name);
  });

  return Array.from(exports).sort();
}

function findTsConfig(rootDir: string): string | undefined {
  const candidate = path.join(rootDir, "tsconfig.json");
  return require("fs").existsSync(candidate)
    ? candidate
    : undefined;
}


export function analyzeTypeScriptFiles(
  options: AnalyzeOptions
): FilesContext {
  const { rootDir, scannedFiles } = options;

  const project = new Project({
    tsConfigFilePath: findTsConfig(rootDir),
    skipAddingFilesFromTsConfig: true
  });

  // Add files explicitly for determinism
  scannedFiles.forEach(file => {
    project.addSourceFileAtPath(
      path.join(rootDir, file.path)
    );
  });

  const files: Record<ID, FileContext> = {};

  for (const scanned of scannedFiles) {
    const sourceFile = project.getSourceFile(
      path.join(rootDir, scanned.path)
    );

    if (!sourceFile) continue;

    const imports = extractImports(sourceFile);
    const exports = extractExports(sourceFile);

    files[scanned.path] = {
      id: scanned.path,
      path: scanned.path,
      moduleId: "unknown", // filled later
      size: scanned.size,
      imports,
      exports,
      role: "", // filled later
      isEntrypoint: scanned.isEntrypoint
    };
  }

  return { files };
}
