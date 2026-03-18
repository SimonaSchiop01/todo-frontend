import type { ErrorResponsePayload } from "../types/features.types";

/**
 * Initialize a record with default values for all keys
 */
export function initRecord<T extends string, U>(
  keys: T[],
  defaultValue: U,
): Record<T, U> {
  const record: Partial<Record<T, U>> = {};
  for (const key of keys) {
    record[key] = defaultValue;
  }
  return record as Record<T, U>;
}

/**
 * Type guard to check if error matches ErrorResponsePayload
 */
export function isErrorResponsePayload(
  error: unknown,
): error is ErrorResponsePayload {
  return (
    !!error &&
    typeof error === "object" &&
    "message" in error &&
    "severity" in error &&
    typeof error.message === "string" &&
    typeof error.severity === "string"
  );
}
