import { MetaInput, RepoMeta } from "./meta";
import { FilesContext } from "./file";
import { ModulesContext } from "./module";
import { DependencyGraph } from "./dependency";
import { ArchitectureContext } from "./architecture";
import { ConventionsContext } from "./conventions";
import { EntrypointsContext } from "./entry";
import { RisksContext } from "./risk";
import { GlossaryContext } from "./glossary";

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
