import { scanFileSystem } from "../packages/core/src/fs/scanner";

scanFileSystem({
  rootDir: process.cwd(),
  extensions: [".ts", ".tsx"]
}).then(console.log);
