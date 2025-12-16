import path from "path";
import {
  ID
} from "../schema/types";
import { FilesContext } from "../schema/file";
import { ModuleContext, ModulesContext } from "../schema/module";

const DEFAULT_ROOT = "src";

export interface ModuleDetectionOptions {
  rootDir?: string;
  rootFolder?: string;
}

function inferModuleId(
  filePath: string,
  rootFolder: string
): ID {
  const parts = filePath.split("/");

  const rootIndex = parts.indexOf(rootFolder);

  // No src/ → treat as core
  if (rootIndex === -1) {
    return "core";
  }

  // src/index.ts → core
  if (parts.length === rootIndex + 2) {
    return "core";
  }

  // src/auth/login.ts → auth
  return parts[rootIndex + 1];
}


export function detectModules(
  filesContext: FilesContext,
  options: ModuleDetectionOptions = {}
): ModulesContext {
  const rootFolder = options.rootFolder ?? DEFAULT_ROOT;

  const modules: Record<ID, ModuleContext> = {};
  const fileEntries = Object.values(filesContext.files);

  for (const file of fileEntries) {
    const moduleId = inferModuleId(file.path, rootFolder);

    if (!modules[moduleId]) {
      modules[moduleId] = {
        id: moduleId,
        name: moduleId,
        purpose: "",
        files: [],
        dependsOn: [],
        publicAPI: [],
        critical: false
      };
    }

    modules[moduleId].files.push(file.id);
    file.moduleId = moduleId;
  }

  return { modules };
}
