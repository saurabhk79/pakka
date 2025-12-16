export type ID = string;
export type ISODateString = string;

export interface Versioned {
  pakkaVersion: string;
  generatedAt: ISODateString;
}
