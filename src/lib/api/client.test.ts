import { afterEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'

import { createApiClient } from './client'
import { ApiError, shouldRetryRequest } from './error'

const schema = z.object({ data: z.array(z.object({ id: z.string() })) })
const client = createApiClient({ baseUrl: 'https://api.example.com/v1' })

afterEach(() => vi.unstubAllGlobals())

describe('JSON API boundary', () => {
  it('preserves the API base path and validates successful data', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValue(Response.json({ data: [{ id: '1' }] }))
    vi.stubGlobal('fetch', fetch)
    expect(await client.request('/tasks', schema)).toEqual({
      data: [{ id: '1' }],
    })
    const [url, options] = fetch.mock.calls[0]!
    expect(String(url)).toBe('https://api.example.com/v1/tasks')
    expect(options.credentials).toBe('omit')
    expect(options.headers.get('Accept')).toBe('application/json')
  })

  it('serializes a mutation and accepts a bodyless 204', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    vi.stubGlobal('fetch', fetch)
    await expect(
      client.request('/tasks/1', z.undefined(), { method: 'DELETE' }),
    ).resolves.toBeUndefined()
    fetch.mockResolvedValue(Response.json({ data: [] }))
    await client.request('/tasks', schema, {
      method: 'POST',
      body: { title: 'Example' },
    })
    const [, options] = fetch.mock.calls[1]!
    expect(options.method).toBe('POST')
    expect(options.body).toBe('{"title":"Example"}')
    expect(options.headers.get('Content-Type')).toBe('application/json')
  })

  it('preserves HTTP status, details, and request ID without exposing server messages', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          Response.json(
            { message: 'private backend detail' },
            { status: 422, headers: { 'x-request-id': 'request-1' } },
          ),
        ),
    )
    const error = await client
      .request('/tasks', schema)
      .catch((error: unknown) => error)
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      status: 422,
      details: { message: 'private backend detail' },
      requestId: 'request-1',
    })
    expect((error as ApiError).message).not.toContain('private backend detail')
  })

  it('keeps a non-JSON HTTP error classified by its status', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          new Response('<html>upstream unavailable</html>', { status: 503 }),
        ),
    )
    await expect(client.request('/tasks', schema)).rejects.toMatchObject({
      status: 503,
    })
  })

  it('rejects invalid JSON and schema mismatches instead of returning empty data', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValue(new Response('invalid', { status: 200 }))
    vi.stubGlobal('fetch', fetch)
    await expect(client.request('/tasks', schema)).rejects.toThrow(
      'invalid JSON',
    )
    fetch.mockResolvedValue(Response.json({ data: [{ id: 123 }] }))
    await expect(client.request('/tasks', schema)).rejects.toThrow(
      'expected contract',
    )
  })

  it('normalizes network failures', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    )
    await expect(client.request('/tasks', schema)).rejects.toMatchObject({
      status: 0,
    })
  })

  it('normalizes a connection failure while reading the response body', async () => {
    const response = new Response()
    vi.spyOn(response, 'text').mockRejectedValue(
      new TypeError('Connection interrupted'),
    )
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response))
    await expect(client.request('/tasks', schema)).rejects.toMatchObject({
      status: 0,
    })
  })

  it('handles timeouts and preserves deliberate caller cancellation', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (_url: unknown, options: RequestInit) =>
          new Promise((_resolve, reject) => {
            options.signal?.addEventListener(
              'abort',
              () => reject(options.signal?.reason),
              { once: true },
            )
          }),
      ),
    )
    await expect(
      client.request('/tasks', schema, { timeoutMs: 5 }),
    ).rejects.toMatchObject({
      status: 0,
      message: 'The request timed out. Please try again.',
    })
    const controller = new AbortController()
    const request = client.request('/tasks', schema, {
      signal: controller.signal,
    })
    controller.abort()
    await expect(request).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('rejects paths escaping the configured backend', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    for (const path of [
      'https://evil.example/tasks',
      '//evil.example',
      '/../tasks',
      '/\\evil.example',
    ]) {
      await expect(client.request(path, schema)).rejects.toThrow()
    }
    expect(fetch).not.toHaveBeenCalled()
  })

  it('rejects base URLs containing secrets or query state', () => {
    for (const baseUrl of [
      'https://token:secret@api.example.com',
      'https://api.example.com?token=secret',
      'file:///tmp/data',
    ]) {
      expect(() => createApiClient({ baseUrl })).toThrow()
    }
  })
})

describe('read retry policy', () => {
  it.each([0, 500, 503])('retries transient status %s', (status) => {
    expect(shouldRetryRequest(new ApiError('temporary', status))).toBe(true)
  })
  it.each([200, 400, 401, 403, 404, 409, 422, 429])(
    'does not retry status %s',
    (status) => {
      expect(
        shouldRetryRequest(
          new ApiError('permanent or explicit retry required', status),
        ),
      ).toBe(false)
    },
  )
  it('does not retry cancellation or unknown failures', () => {
    expect(
      shouldRetryRequest(new DOMException('cancelled', 'AbortError')),
    ).toBe(false)
    expect(shouldRetryRequest(new Error('unexpected'))).toBe(false)
  })
})
