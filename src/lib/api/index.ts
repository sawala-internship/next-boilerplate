import { env } from '@/config/env'

import { createApiClient } from './client'

// Demo mode never calls this client. API mode is validated by config/env.ts.
export const api = env.apiBaseUrl
  ? createApiClient({ baseUrl: env.apiBaseUrl })
  : null

export { ApiError, getErrorMessage } from './error'
