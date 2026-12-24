import type { NIErrorResponse } from '@networkinternational/ni-card-management-sdk';

// Results can carry a PIN or card details, so only their presence is logged.
export function logCallback(
  label: string,
  error: NIErrorResponse | null | undefined,
  result: unknown
): void {
  console.log(label, {
    error,
    hasResult: result !== null && result !== undefined && result !== '',
  });
}
