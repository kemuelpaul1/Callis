import { AppError } from "./AppError";
import { ErrorCode } from "./ErrorCode";
import { ErrorSeverity } from "./ErrorSeverity";

/**
 * @description Maps an error to an AppError shape.
 * @param error
 * @returns AppError mapped from the error
 */
export function mapError(error: {
  code: string | undefined;
  status: number | undefined;
}): AppError {
  console.log("MAPPER AS", error);

  // Normalize error code to lower case letters
  const code = error.code?.toLowerCase();
  console.log("CODE", code);
  switch (code) {
    case "invalid_credentials":
      return new AppError(
        ErrorCode.AUTH_INVALID_CREDENTIALS,
        ErrorSeverity.WARNING,
        error.status,
        error
      );
    case "email_taken":
      return new AppError(
        ErrorCode.AUTH_EMAIL_TAKEN,
        ErrorSeverity.WARNING,
        error.status,
        error
      );
    case "user_not_found":
      return new AppError(
        ErrorCode.USER_NOT_FOUND,
        ErrorSeverity.WARNING,
        error.status,
        error
      );
    case "request_timeout":
      return new AppError(
        ErrorCode.NETWORK,
        ErrorSeverity.INFO,
        error.status,
        error
      );

    default:
      return new AppError(ErrorCode.UNKNOWN, ErrorSeverity.ERROR, 500, error);
  }
}
