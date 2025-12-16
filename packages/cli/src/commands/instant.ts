import process from "process";
import { loadRepoContext } from "../../../core/src/schema/loader";

export function instant() {
  const rootDir = process.cwd();
  const pakka = loadRepoContext(rootDir);

  const lines: string[] = [];

  // Repo overview
  lines.push("## Repo Overview");
  lines.push(`Name: ${pakka.meta.repoName}`);
  lines.push(`Language: ${pakka.meta.language}`);
  lines.push("");

  // Architecture
  if (pakka.architecture.rules.length > 0) {
    lines.push("## Architecture Rules");
    pakka.architecture.rules.forEach(r => {
      lines.push(`- ${r.description}`);
    });
    lines.push("");
  }

  // Core modules
  lines.push("## Core Modules");
  Object.values(pakka.modules.modules)
    .sort((a, b) => b.files.length - a.files.length)
    .slice(0, 6)
    .forEach(m => {
      lines.push(`- ${m.name} (${m.files.length} files)`);
    });
  lines.push("");

  // Dependencies
  lines.push("## Key Dependencies");
  pakka.dependencies.edges
    .filter(e => e.type === "external")
    .slice(0, 10)
    .forEach(e => {
      lines.push(`- ${e.to}`);
    });
  lines.push("");

  // Conventions
  if (Object.keys(pakka.conventions).length > 0) {
    lines.push("## Conventions");
    if (pakka.conventions.errorHandling) {
      lines.push(`- Errors: ${pakka.conventions.errorHandling}`);
    }
    if (pakka.conventions.stateManagement) {
      lines.push(`- State: ${pakka.conventions.stateManagement}`);
    }
    lines.push("");
  }

  // Risks
  if (pakka.risks.hotspots.length > 0) {
    lines.push("## Known Risks");
    pakka.risks.hotspots.forEach(r => {
      lines.push(`- ${r.id}: ${r.reason} (${r.severity})`);
    });
    lines.push("");
  }

  console.log(lines.join("\n"));
}
