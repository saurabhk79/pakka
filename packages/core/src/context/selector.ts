
import { RepoContextIndex } from "../schema";
import { TaskIntent } from "../schema/task";
import { ModuleContext } from "../schema/module";
import { FileContext } from "../schema/file";
import { DependencyEdge } from "../schema/dependency";
import { RiskHotspot } from "../schema/risk";

export interface ContextSlice {
  meta: RepoContextIndex["meta"];
  architecture: RepoContextIndex["architecture"];
  modules: ModuleContext[];
  files: FileContext[];
  dependencies: DependencyEdge[];
  conventions: RepoContextIndex["conventions"];
  risks: RiskHotspot[];
  task: TaskIntent;
}

function selectPrimaryModules(
  pakka: RepoContextIndex,
  task: TaskIntent
): ModuleContext[] {
  if (task.domains.length === 0) {
    return [];
  }

  return task.domains
    .map(d => pakka.modules.modules[d])
    .filter(Boolean);
}

function expandDependencies(
  pakka: RepoContextIndex,
  modules: ModuleContext[],
  depth = 1
): ModuleContext[] {
  const result = new Map<string, ModuleContext>();
  const queue = [...modules.map(m => m.id)];

  modules.forEach(m => result.set(m.id, m));

  for (let d = 0; d < depth; d++) {
    for (const edge of pakka.dependencies.edges) {
      if (edge.type !== "internal") continue;

      if (queue.includes(edge.from) && !result.has(edge.to)) {
        const mod = pakka.modules.modules[edge.to];
        if (mod) result.set(mod.id, mod);
      }
    }
  }

  return Array.from(result.values());
}

function selectFiles(
  pakka: RepoContextIndex,
  modules: ModuleContext[],
  maxFiles = 20
): FileContext[] {
  const moduleIds = new Set(modules.map(m => m.id));

  return Object.values(pakka.files.files)
    .filter(f => moduleIds.has(f.moduleId))
    .sort((a, b) => Number(b.isEntrypoint) - Number(a.isEntrypoint))
    .slice(0, maxFiles);
}

function selectDependencies(
  pakka: RepoContextIndex,
  modules: ModuleContext[]
): DependencyEdge[] {
  const ids = new Set(modules.map(m => m.id));

  return pakka.dependencies.edges.filter(
    e => ids.has(e.from) && ids.has(e.to)
  );
}

function selectRisks(
  pakka: RepoContextIndex,
  modules: ModuleContext[]
): RiskHotspot[] {
  const fileSet = new Set(
    modules.flatMap(m => m.files)
  );

  return pakka.risks.hotspots.filter(r =>
    r.files.some(f => fileSet.has(f))
  );
}

export function selectContextForTask(
  pakka: RepoContextIndex,
  task: TaskIntent
): ContextSlice {
  const primary = selectPrimaryModules(pakka, task);
  const expanded = expandDependencies(pakka, primary, 1);

  const files = selectFiles(pakka, expanded);
  const dependencies = selectDependencies(pakka, expanded);
  const risks = selectRisks(pakka, expanded);

  return {
    meta: pakka.meta,
    architecture: pakka.architecture,
    modules: expanded,
    files,
    dependencies,
    conventions: pakka.conventions,
    risks,
    task
  };
}
