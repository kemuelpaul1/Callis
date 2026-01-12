export const ErrorSeverity = {
  INFO: "INFO",
  WARNING: "WARNING",
  ERROR: "ERROR",
  CRITICAL: "CRITICAL",
} as const;

export type ErrorSeverity = keyof typeof ErrorSeverity;
