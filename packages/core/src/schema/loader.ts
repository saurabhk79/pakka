import fs from "fs";
import path from "path";
import { RepoContextIndex } from "../../../core/src/schema";

const CONTEXT_DIR = ".repo-context";

export function loadRepoContext(rootDir: string): RepoContextIndex {
  const dir = path.join(rootDir, CONTEXT_DIR);

  function read<T>(file: string): T {
    const p = path.join(dir, file);
    if (!fs.existsSync(p)) {
      throw new Error(`Missing context file: ${file}`);
    }
    return JSON.parse(fs.readFileSync(p, "utf-8"));
  }

  return {
    meta: read("meta.json"),
    files: read("files.json"),
    modules: read("modules.json"),
    dependencies: read("dependencies.json"),
    architecture: read("architecture.json"),
    conventions: read("conventions.json"),
    entrypoints: read("entrypoints.json"),
    risks: read("risks.json"),
    glossary: read("glossary.json")
  };
}
