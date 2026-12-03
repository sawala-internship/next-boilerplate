'use client'

import { ThemeProvider } from 'next-themes'
import { SWRConfig } from 'swr'

import { Toaster } from '@/components/ui/sonner'
import { shouldRetryRequest } from '@/lib/api/error'

const swrConfig = {
  revalidateOnFocus: true,
  revalidateOnReconnect: true,
  errorRetryCount: 2,
  shouldRetryOnError: shouldRetryRequest,
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SWRConfig value={swrConfig}>
        {children}
        <Toaster richColors closeButton />
      </SWRConfig>
    </ThemeProvider>
  )
}
