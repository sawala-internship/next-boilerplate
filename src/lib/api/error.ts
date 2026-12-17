export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
    public readonly requestId?: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export function shouldRetryRequest(error: unknown) {
  if (error instanceof DOMException && error.name === 'AbortError') return false
  return (
    error instanceof ApiError && (error.status === 0 || error.status >= 500)
  )
}

export function getErrorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 401)
    return 'Your session has expired. Please sign in again.'
  if (error instanceof ApiError && error.status === 403)
    return 'You do not have permission to perform this action.'
  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.'
}
