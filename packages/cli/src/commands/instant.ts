import process from "process";
import { loadRepoContext } from "../../../core/src/schema/loader";

export function instant() {
  const rootDir = process.cwd();
  const ctx = loadRepoContext(rootDir);

  const lines: string[] = [];

  // Repo overview
  lines.push("## Repo Overview");
  lines.push(`Name: ${ctx.meta.repoName}`);
  lines.push(`Language: ${ctx.meta.language}`);
  lines.push("");

  // Architecture
  if (ctx.architecture.rules.length > 0) {
    lines.push("## Architecture Rules");
    ctx.architecture.rules.forEach(r => {
      lines.push(`- ${r.description}`);
    });
    lines.push("");
  }

  // Core modules
  lines.push("## Core Modules");
  Object.values(ctx.modules.modules)
    .sort((a, b) => b.files.length - a.files.length)
    .slice(0, 6)
    .forEach(m => {
      lines.push(`- ${m.name} (${m.files.length} files)`);
    });
  lines.push("");

  // Dependencies
  lines.push("## Key Dependencies");
  ctx.dependencies.edges
    .filter(e => e.type === "external")
    .slice(0, 10)
    .forEach(e => {
      lines.push(`- ${e.to}`);
    });
  lines.push("");

  // Conventions
  if (Object.keys(ctx.conventions).length > 0) {
    lines.push("## Conventions");
    if (ctx.conventions.errorHandling) {
      lines.push(`- Errors: ${ctx.conventions.errorHandling}`);
    }
    if (ctx.conventions.stateManagement) {
      lines.push(`- State: ${ctx.conventions.stateManagement}`);
    }
    lines.push("");
  }

  // Risks
  if (ctx.risks.hotspots.length > 0) {
    lines.push("## Known Risks");
    ctx.risks.hotspots.forEach(r => {
      lines.push(`- ${r.id}: ${r.reason} (${r.severity})`);
    });
    lines.push("");
  }

  console.log(lines.join("\n"));
}
