import { MetaInput, RepoMeta } from "./meta";
import { FileContext, FilesContext } from "./file";
import { ModuleContext, ModulesContext } from "./module";
import { DependencyEdge, DependencyGraph } from "./dependency";
import { ArchitectureContext } from "./architecture";
import { ConventionsContext } from "./conventions";
import { EntrypointsContext } from "./entry";
import { RiskHotspot, RisksContext } from "./risk";
import { GlossaryContext } from "./glossary";
import { TaskIntent } from "./task";

export interface RepoContextIndex {
  meta: MetaInput;
  files: FilesContext;
  modules: ModulesContext;
  dependencies: DependencyGraph;
  architecture: ArchitectureContext;
  conventions: ConventionsContext;
  entrypoints: EntrypointsContext;
  risks: RisksContext;
  glossary: GlossaryContext;
}

export interface ContextSlice {
  meta: RepoMeta;
  architecture: ArchitectureContext;
  modules: ModuleContext[];
  files: FileContext[];
  dependencies: DependencyEdge[];
  conventions: ConventionsContext;
  risks: RiskHotspot[];
  task: TaskIntent;
}
