export type ID = string;
export type ISODateString = string;

export interface Versioned {
  ctxVersion: string;
  generatedAt: ISODateString;
}
