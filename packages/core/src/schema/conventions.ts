export interface NamingConvention {
  files?: string;
  variables?: string;
  classes?: string;
}

export interface ConventionsContext {
  naming?: NamingConvention;
  errorHandling?: string;
  stateManagement?: string;
  testing?: string;
}
