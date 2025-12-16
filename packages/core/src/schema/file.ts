import { ID } from "./types";

export interface FileContext {
  id: ID; // normalized path
  path: string;
  moduleId: ID;
  size: number; // bytes
  imports: string[];
  exports: string[];
  role: string; // ONE sentence
  isEntrypoint: boolean;
}

export interface FilesContext {
  files: Record<ID, FileContext>;
}
