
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
  ctx: RepoContextIndex,
  task: TaskIntent
): ModuleContext[] {
  if (task.domains.length === 0) {
    return [];
  }

  return task.domains
    .map(d => ctx.modules.modules[d])
    .filter(Boolean);
}

function expandDependencies(
  ctx: RepoContextIndex,
  modules: ModuleContext[],
  depth = 1
): ModuleContext[] {
  const result = new Map<string, ModuleContext>();
  const queue = [...modules.map(m => m.id)];

  modules.forEach(m => result.set(m.id, m));

  for (let d = 0; d < depth; d++) {
    for (const edge of ctx.dependencies.edges) {
      if (edge.type !== "internal") continue;

      if (queue.includes(edge.from) && !result.has(edge.to)) {
        const mod = ctx.modules.modules[edge.to];
        if (mod) result.set(mod.id, mod);
      }
    }
  }

  return Array.from(result.values());
}

function selectFiles(
  ctx: RepoContextIndex,
  modules: ModuleContext[],
  maxFiles = 20
): FileContext[] {
  const moduleIds = new Set(modules.map(m => m.id));

  return Object.values(ctx.files.files)
    .filter(f => moduleIds.has(f.moduleId))
    .sort((a, b) => Number(b.isEntrypoint) - Number(a.isEntrypoint))
    .slice(0, maxFiles);
}

function selectDependencies(
  ctx: RepoContextIndex,
  modules: ModuleContext[]
): DependencyEdge[] {
  const ids = new Set(modules.map(m => m.id));

  return ctx.dependencies.edges.filter(
    e => ids.has(e.from) && ids.has(e.to)
  );
}

function selectRisks(
  ctx: RepoContextIndex,
  modules: ModuleContext[]
): RiskHotspot[] {
  const fileSet = new Set(
    modules.flatMap(m => m.files)
  );

  return ctx.risks.hotspots.filter(r =>
    r.files.some(f => fileSet.has(f))
  );
}

export function selectContextForTask(
  ctx: RepoContextIndex,
  task: TaskIntent
): ContextSlice {
  const primary = selectPrimaryModules(ctx, task);
  const expanded = expandDependencies(ctx, primary, 1);

  const files = selectFiles(ctx, expanded);
  const dependencies = selectDependencies(ctx, expanded);
  const risks = selectRisks(ctx, expanded);

  return {
    meta: ctx.meta,
    architecture: ctx.architecture,
    modules: expanded,
    files,
    dependencies,
    conventions: ctx.conventions,
    risks,
    task
  };
}
