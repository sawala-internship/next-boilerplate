# Architecture

## Scope and decisions

This is a frontend foundation for a separate REST backend. Next.js owns routing, composition, and rendering; the backend owns durable data, authentication, authorization, and business rules. The included localStorage adapter is an explicit learning example.

The current stack is defined in `package.json`. Server Components are the default, feature modules own domain behavior, and shared primitives remain independent. SWR is the sole server-state library; local React state handles transient controls. Add a global store only when a documented cross-feature requirement justifies it.

## Boundaries

| Location             | Owns                                                     | Does not own                                     |
| -------------------- | -------------------------------------------------------- | ------------------------------------------------ |
| `app/`               | Routes, metadata, layout, page composition, route states | Domain API requests and form business rules      |
| `features/<name>/`   | Domain schema, service, hooks, UI, local constants       | Generic design-system primitives                 |
| `components/ui/`     | shadcn/ui source and visual primitives                   | Feature imports or API calls                     |
| `components/layout/` | Navigation and application chrome                        | Domain-specific CRUD                             |
| `components/shared/` | Proven reusable application components                   | Speculative wrappers or duplicated feature logic |
| `lib/`               | HTTP infrastructure and shared utilities                 | Feature imports or domain rules                  |
| `config/`            | Validated public configuration                           | Secrets or user/session state                    |

External callers import `@/features/tasks`; internal code uses relative imports. Public indices expose the smallest useful API. ESLint prohibits deep absolute feature imports and feature dependencies in `lib/` or `components/ui/`.

## Reference data flow

`TaskWorkspace → useTasks / useSWRMutation → taskService → demoTaskRepository OR api.request → Zod response validation`

- The service chooses the configured data source and validates writes.
- The demo adapter stores validated task arrays per browser origin.
- API mode calls the configured REST base URL and validates the response envelope.
- Queries and mutations share a collection key. Successful mutations revalidate that key; a failed mutation does not announce success or close the form.
- Derived counts and filters are calculated from loaded data. Missing data is not rendered as a misleading zero.
- Stale data stays visible when a revalidation fails, with an explicit error message.

The example filters a small loaded collection in the browser. A real growing collection should use server pagination/filtering, validated query parameters, and keys containing those parameters. Do not fetch an unbounded production table to mimic the demo.

## Rendering and state

Keep layouts and pages on the server; import the interactive feature as a Client Component. Providers wrap theme and SWR context without turning all descendants into Client Components. Browser-only APIs belong in browser operations, never module initialization shared with the server.

Use React state for dialogs, search, and filters. Use React Hook Form for editable values. Use SWR for remote data, pending mutations, and revalidation. Do not copy SWR data into another store or effect unless the feature requires an explicit editable draft.

Authenticated SSR and server-side fetching require a project-specific server-only client with per-request credentials. Never use a shared module-level user cache or assume the browser client automatically forwards server cookies.

## Adding a feature

1. Agree on the contract and observable behavior.
2. Generate a feature or resource using Plop.
3. Replace example schema fields and implement the actual service methods.
4. Add SWR keys for each resource/query shape and invalidate affected lists/details deliberately.
5. Compose the public feature in a thin route. Implement complete UI states.
6. Add meaningful tests, document the contract, and run the checks.

Do not create empty layers or compulsory atomic-design folders. Extract shared code when there is a concrete reuse or clarity benefit.
