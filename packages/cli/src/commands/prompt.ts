import process from "process";

import { loadRepoContext } from "../../../core/src/schema/loader";
import { classifyTask } from "../../../core/src/task/classifier";
import { selectContextForTask } from "../../../core/src/context/selector";

export function prompt(task: string) {
  const rootDir = process.cwd();

  // 1. Load repo context
  const repoContext = loadRepoContext(rootDir);

  // 2. Classify task
  const intent = classifyTask(task, repoContext.modules);

  // 3. Select context
  const slice = selectContextForTask(repoContext, intent);

  const out: string[] = [];

  // Task
  out.push("## Task");
  out.push(slice.task.raw);
  out.push("");

  // Repo overview
  out.push("## Repo Overview");
  out.push(`Name: ${slice.meta.repoName}`);
  out.push(`Language: ${slice.meta.language}`);
  out.push("");

  // Architecture
  if (slice.architecture.rules.length > 0) {
    out.push("## Architecture Rules");
    slice.architecture.rules.forEach(r => {
      out.push(`- ${r.description}`);
    });
    out.push("");
  }

  // Modules
  out.push("## Relevant Modules");
  slice.modules.forEach(m => {
    out.push(`- ${m.id}: ${m.purpose || "no description"}`);
  });
  out.push("");

  // Files
  out.push("## Relevant Files");
  slice.files.forEach(f => {
    out.push(`- ${f.path}`);
  });
  out.push("");

  // Dependencies
  if (slice.dependencies.length > 0) {
    out.push("## Dependencies");
    slice.dependencies.forEach(d => {
      out.push(`- ${d.from} → ${d.to}`);
    });
    out.push("");
  }

  // Conventions
  if (Object.keys(slice.conventions).length > 0) {
    out.push("## Conventions");
    if (slice.conventions.errorHandling) {
      out.push(`- Error handling: ${slice.conventions.errorHandling}`);
    }
    if (slice.conventions.stateManagement) {
      out.push(`- State management: ${slice.conventions.stateManagement}`);
    }
    out.push("");
  }

  // Risks
  if (slice.risks.length > 0) {
    out.push("## Known Risks");
    slice.risks.forEach(r => {
      out.push(`- ${r.reason} (${r.severity})`);
    });
    out.push("");
  }

  console.log(out.join("\n"));
}
