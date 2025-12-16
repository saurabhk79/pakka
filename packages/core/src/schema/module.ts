import { ID } from "./types";

export interface ModuleContext {
  id: ID;
  name: string;
  purpose: string; // short, factual
  files: ID[];
  dependsOn: ID[];
  publicAPI: string[];
  critical: boolean;
}

export interface ModulesContext {
  modules: Record<ID, ModuleContext>;
}
