import path from "path";
import { DependencyEdge, DependencyGraph } from "../schema/dependency";
import { FilesContext } from "../schema/file";
import { ModulesContext } from "../schema/module";
import {
  ID
} from "../schema/types";

function resolveRelativeImportModule(
  importPath: string,
  fromFilePath: string,
  filesContext: FilesContext
): ID | null {
  const fromDir = path.posix.dirname(fromFilePath);
  const resolved = path.posix.normalize(
    path.posix.join(fromDir, importPath)
  );

  // Try direct match
  const direct = filesContext.files[`${resolved}.ts`]
    || filesContext.files[`${resolved}.tsx`]
    || filesContext.files[`${resolved}/index.ts`]
    || filesContext.files[`${resolved}/index.tsx`];

  if (!direct) return null;

  return direct.moduleId;
}

function resolveImportToEdge(
  fromModule: ID,
  importPath: string,
  filePath: string,
  filesContext: FilesContext,
  modulesContext: ModulesContext
): DependencyEdge | null {
  // External package
  if (!importPath.startsWith(".")) {
    return {
      from: fromModule,
      to: importPath,
      type: "external"
    };
  }

  // Internal relative import
  const targetModule = resolveRelativeImportModule(
    importPath,
    filePath,
    filesContext
  );

  if (!targetModule || targetModule === fromModule) {
    return null;
  }

  return {
    from: fromModule,
    to: targetModule,
    type: "internal"
  };
}


export function buildDependencyGraph(
  filesContext: FilesContext,
  modulesContext: ModulesContext
): DependencyGraph {
  const edges = new Map<string, DependencyEdge>();

  for (const file of Object.values(filesContext.files)) {
    const fromModule = file.moduleId;

    for (const imp of file.imports) {
      const edge = resolveImportToEdge(
        fromModule,
        imp,
        file.path,
        filesContext,
        modulesContext
      );

      if (!edge) continue;

      const key = `${edge.from}->${edge.to}:${edge.type}`;
      edges.set(key, edge);
    }
  }

  return {
    edges: Array.from(edges.values())
  };
}
