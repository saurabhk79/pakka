import { ID } from "./types";

export interface ArchitectureLayer {
  id: ID;
  name: string;
  allowedDependencies: ID[];
}

export interface ArchitectureRule {
  description: string;
}

export interface ArchitectureContext {
  layers: ArchitectureLayer[];
  rules: ArchitectureRule[];
}
