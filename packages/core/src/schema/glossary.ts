export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface GlossaryContext {
  terms: GlossaryTerm[];
}
