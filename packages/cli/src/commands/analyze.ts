import path from "path";
import process from "process";
import { scanFileSystem } from "../../../core/src/fs/scanner";
import { analyzeTypeScriptFiles } from "../../../core/src/ast/tsAnalyzer";
import { detectModules } from "../../../core/src/modules/detector";
import { buildDependencyGraph } from "../../../core/src/graph/dependencyGraph";
import { RepoContextIndex } from "../../../core/src/schema";
import { writeRepoContext } from "../../../core/src/schema/writer";


export async function analyze() {
  const rootDir = process.cwd();

  console.log("🔍 Scanning filesystem...");
  const scannedFiles = await scanFileSystem({
    rootDir,
    extensions: [".ts", ".tsx"]
  });

  console.log(`✔ Found ${scannedFiles.length} files`);

  console.log("🧠 Analyzing TypeScript AST...");
  const filesContext = analyzeTypeScriptFiles({
    rootDir,
    scannedFiles
  });

  console.log("🧩 Detecting modules...");
  const modulesContext = detectModules(filesContext);

  console.log("🔗 Building dependency graph...");
  const dependencyGraph = buildDependencyGraph(
    filesContext,
    modulesContext
  );

  console.log("📦 Assembling repo context...");

  const context: RepoContextIndex = {
    meta: {
      repoName: path.basename(rootDir),
      rootDir,
      language: "typescript",
      frameworks: [],
      packageManager: "unknown"
    },
    files: filesContext,
    modules: modulesContext,
    dependencies: dependencyGraph,
    architecture: {
      layers: [],
      rules: []
    },
    conventions: {},
    entrypoints: {
      entrypoints: []
    },
    risks: {
      hotspots: []
    },
    glossary: {
      terms: []
    }
  };

  console.log("💾 Writing .repo-context...");
  writeRepoContext(rootDir, context);

  console.log("✅ Analysis complete");
}
