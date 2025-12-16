import { ID } from "./types";

export interface DependencyEdge {
  from: ID;
  to: ID;
  type: "internal" | "external";
}

export interface DependencyGraph {
  edges: DependencyEdge[];
}
