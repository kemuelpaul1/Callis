import { ErrorCode } from "./ErrorCode";
import { ErrorSeverity } from "./ErrorSeverity";

export class AppError extends Error {
  constructor(
    public code: ErrorCode,
    public severity: ErrorSeverity,
    public status?: number,
    public cause?: unknown
  ) {
    super(code);
  }
}
