# REST API integration

## Data sources

`NEXT_PUBLIC_DATA_SOURCE=demo` uses the task feature's browser localStorage repository. It does not make HTTP requests. `NEXT_PUBLIC_DATA_SOURCE=api` uses the real HTTP client and requires `NEXT_PUBLIC_API_BASE_URL`. These are public, build-time values; changing production configuration requires a rebuild.

```dotenv
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=https://api.example.com/v1
```

The base path is preserved: `/tasks` resolves to `https://api.example.com/v1/tasks`. Only paths within the configured base are accepted. Never put credentials, tokens, signed URLs, or private data in these variables.

## The example task contract

This contract demonstrates the frontend; it does not assert that your backend already supports it. Confirm and adapt the schema with the backend owner.

| Operation | Request                                          | Expected success                                           |
| --------- | ------------------------------------------------ | ---------------------------------------------------------- |
| List      | `GET /tasks`                                     | `200 { "data": Task[] }`                                   |
| Create    | `POST /tasks` with `TaskInput`                   | `201 { "data": Task }` (any successful status is accepted) |
| Update    | `PATCH /tasks/:id` with the complete `TaskInput` | `200 { "data": Task }`                                     |
| Delete    | `DELETE /tasks/:id`                              | `204` with no body                                         |

```ts
type TaskInput = {
  title: string // trimmed, 3–100 characters
  description: string // trimmed, at most 500 characters; empty is allowed
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
}
type Task = TaskInput & {
  id: string
  createdAt: string // ISO 8601 UTC datetime
}
```

The source of truth is `src/features/tasks/schemas/task.schema.ts`. Both writes and responses are validated. An unexpected envelope is an integration error, not an empty collection. If your backend uses another shape or numeric IDs, adapt the feature schema/service deliberately.

## HTTP behavior

`createApiClient` accepts a base URL and an explicit credentials strategy. `request(path, schema, options)` supports HTTP method, JSON body, headers, caller cancellation, and a timeout (10 seconds by default). Empty successful responses are passed as `undefined` to the supplied schema; use `z.undefined()` for a bodyless delete. File uploads need a dedicated FormData method; do not pass FormData to this JSON method.

Errors preserve an HTTP `status`, structured `details`, and an optional `x-request-id`. Network/timeout failures use status `0`. Upstream HTML and arbitrary backend messages are not displayed automatically. Features may map an agreed validation error shape to RHF field errors; do not guess a backend envelope.

The default SWR retry policy retries network failures and HTTP 5xx reads at most twice. It does not retry 4xx, aborted requests, malformed successful JSON, or successful responses that fail the schema. Mutations require an explicit user action and are never automatically retried. Add an idempotency contract before retrying a write with an uncertain outcome.

Keep request IDs useful for support, but avoid logging raw response payloads, credentials, or personal data. Error presentation belongs to the feature. The transport does not redirect the browser or announce toast success.

## Authentication follows the real project

The default client uses `credentials: 'omit'` and has no token, session store, login page, or access guard. Before connecting protected resources, record:

- Backend/auth owner and development environment.
- Session method, cookie settings or access-token lifecycle, refresh behavior, and logout invalidation.
- Allowed origins, CORS and credential requirements, and CSRF controls where relevant.
- Endpoint permissions and expected 401/403 behavior.
- Whether authenticated SSR is required and how server-only credentials are forwarded per request.

For an agreed cookie-based API, configure `credentials: 'include'` in `src/lib/api/index.ts`, and configure the backend's exact allowed frontend origin and credentials support. The backend must set suitable HttpOnly, Secure, and SameSite attributes and appropriate CSRF protections. For an agreed bearer-token flow, add the project's provider at the transport boundary; do not hardcode or store long-lived tokens in localStorage.

The backend enforces authorization and business rules. Hiding a button or checking a client role cannot protect an endpoint. Clear user-scoped SWR caches on logout/account changes and include account/tenant scope in keys where necessary. The task example has no auth and must not be reused as an authenticated cache design without adaptation.

## SWR integration

Each feature owns its keys and typed fetcher. Include pagination, search/filter/sort parameters, and tenant/user scope in keys when they affect the response. Encode IDs and serialize query parameters with `URLSearchParams`.

Use `useSWRMutation` for writes and deliberately revalidate affected keys. The example uses a shared collection key and waits for the write before closing the form. With separate detail/list endpoints, invalidate both. If using optimistic updates, define rollback behavior and test the failure case. Avoid a second cache library or global store for the same remote data.

## Real integration verification

Use a non-production backend and agreed test accounts. Verify a valid read/write, invalid input, 401, 403, missing record, conflict, network failure, timeout, and a schema mismatch as appropriate. Confirm refresh behavior and permission enforcement with the backend owner. Add project-specific contract/integration and E2E tests; local demo journeys only establish the frontend example.
