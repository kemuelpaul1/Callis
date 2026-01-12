import { ErrorCode } from "./ErrorCode";

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  NETWORK: "Check your connection and try again.",
  AUTH_INVALID_CREDENTIALS: "Incorrect email or password.",
  AUTH_EMAIL_TAKEN: "An account with this email already exists.",
  UNAUTHORIZED: "Please login to access this resource.",
  FORBIDDEN: "You do not have access to this resource.",
  NOT_FOUND: "The resource you are trying to access does not exist.",
  VALIDATION_FAILED: "Please check the data you provided.",
  USER_NOT_FOUND:
    "The user does not exist. Enter a different account or get a new one.",
  UNKNOWN: "Something went wrong. Please try again later.",
};
