import { z } from 'zod'

const publicEnvSchema = z
  .object({
    dataSource: z.enum(['demo', 'api']),
    apiBaseUrl: z
      .url()
      .refine((value) => /^https?:\/\//.test(value), 'Use an HTTP(S) API URL')
      .optional(),
  })
  .superRefine((value, context) => {
    if (value.dataSource === 'api' && !value.apiBaseUrl) {
      context.addIssue({
        code: 'custom',
        path: ['apiBaseUrl'],
        message: 'API mode requires NEXT_PUBLIC_API_BASE_URL',
      })
    }
  })

// Next.js only inlines public variables accessed by their literal names.
// Never add server secrets to this module.
export const env = publicEnvSchema.parse({
  dataSource: process.env.NEXT_PUBLIC_DATA_SOURCE ?? 'demo',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || undefined,
})
