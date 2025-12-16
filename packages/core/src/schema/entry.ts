import { ID } from "./types";

export interface Entrypoint {
  id: ID;
  file: ID;
  description: string;
}

export interface EntrypointsContext {
  entrypoints: Entrypoint[];
}
