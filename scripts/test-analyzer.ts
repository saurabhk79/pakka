import { analyzeTypeScriptFiles } from "../packages/core/src/ast/tsAnalyzer";
import { scanFileSystem } from "../packages/core/src/fs/scanner";

(async () => {
  const scanned = await scanFileSystem({
    rootDir: process.cwd(),
    extensions: [".ts", ".tsx"],
  });

  const files = analyzeTypeScriptFiles({
    rootDir: process.cwd(),
    scannedFiles: scanned,
  });

  console.log(Object.values(files.files).slice(0, 3));
})();
