import type { z } from 'zod'

import { ApiError } from './error'

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown
  timeoutMs?: number
}

type ApiClientOptions = {
  baseUrl: string
  // Explicitly choose the real project's cookie / bearer strategy here.
  credentials?: RequestCredentials
}

export function createApiClient({
  baseUrl,
  credentials = 'omit',
}: ApiClientOptions) {
  const base = new URL(baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`)
  if (
    !['https:', 'http:'].includes(base.protocol) ||
    base.search ||
    base.hash ||
    base.username ||
    base.password
  ) {
    throw new Error(
      'API base URL must be HTTP(S), without credentials, a query, or a fragment.',
    )
  }

  return {
    async request<T>(
      path: string,
      schema: z.ZodType<T>,
      options: RequestOptions = {},
    ): Promise<T> {
      if (
        !path.startsWith('/') ||
        path.startsWith('//') ||
        path.includes('\\')
      ) {
        throw new Error('Use a relative API path starting with a single slash.')
      }
      const url = new URL(path.slice(1), base)
      if (
        url.origin !== base.origin ||
        !url.pathname.startsWith(base.pathname)
      ) {
        throw new Error('API paths cannot escape the configured base URL.')
      }
      const { body, timeoutMs = 10_000, signal, headers, ...init } = options
      const timeout = AbortSignal.timeout(timeoutMs)
      const requestSignal = signal
        ? AbortSignal.any([signal, timeout])
        : timeout
      const requestHeaders = new Headers(headers)
      requestHeaders.set('Accept', 'application/json')
      if (body !== undefined)
        requestHeaders.set('Content-Type', 'application/json')

      const serializedBody =
        body === undefined ? undefined : JSON.stringify(body)
      let response: Response
      let text: string
      try {
        response = await fetch(url, {
          ...init,
          headers: requestHeaders,
          credentials: init.credentials ?? credentials,
          body: serializedBody,
          signal: requestSignal,
        })
        text = await response.text()
      } catch (error) {
        if (signal?.aborted) throw error
        throw new ApiError(
          timeout.aborted
            ? 'The request timed out. Please try again.'
            : 'Unable to reach the server. Check your connection.',
          0,
        )
      }

      const requestId = response.headers.get('x-request-id') ?? undefined
      let payload: unknown = undefined
      if (text) {
        try {
          payload = JSON.parse(text) as unknown
        } catch {
          if (response.ok)
            throw new ApiError(
              'The server returned an invalid JSON response.',
              response.status,
              undefined,
              requestId,
            )
        }
      }

      if (!response.ok) {
        // Keep structured details for deliberate field-error mapping in features.
        // Avoid rendering upstream HTML, stack traces, or arbitrary messages in the UI.
        throw new ApiError(
          `Request failed (${response.status}). Please try again or contact your project mentor.`,
          response.status,
          payload,
          requestId,
        )
      }

      const parsed = schema.safeParse(payload)
      if (!parsed.success)
        throw new ApiError(
          'The API response does not match the expected contract.',
          response.status,
          parsed.error.issues,
          requestId,
        )
      return parsed.data
    },
  }
}
