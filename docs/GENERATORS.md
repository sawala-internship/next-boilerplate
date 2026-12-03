# Plop generators

Generators create consistent starting points. They do not decide product behavior, establish a real backend contract, or create production auth.

```bash
pnpm generate
pnpm generate component page-heading server
pnpm generate component search-control client
pnpm generate resource category /categories
pnpm generate feature product /products
```

Names are kebab-case, beginning with a letter. Endpoints start with a single `/` and contain only lower-case resource segments. Specify the actual plural endpoint instead of relying on automatic pluralization.

## Output

- **component:** `src/components/shared/<name>/<name>.tsx`, Server Component by default; choose client only when needed.
- **resource:** `src/features/<name>/{schemas,services,hooks}` and a public `index.ts`. It provides a validated GET list service and a SWR hook.
- **feature:** the resource files, a read-only list with loading/empty/error states, and a public component export.

Resource and feature schemas initially contain `id` and `name`; **replace them with the agreed contract**. The list envelope starts as `{ data: [...] }`. Generated services call the real API client, even if the sample task is running in demo mode. Configure an API and adapt the contract before using them. This is deliberate: a generator must not silently substitute fake data.

Generators never create routes automatically. Import the public feature from a thin page when it is ready:

```tsx
import { ProductList } from '@/features/product'

export default function ProductsPage() {
  return <ProductList />
}
```

No existing component/feature directory is overwritten, including with `--force`. Invalid names/endpoints fail before writing files. A scaffold is not “done” until requirements, UI behavior, integration, and verification are complete.

## Extending templates

Edit `plopfile.mjs` and `plop-templates/`, then run `pnpm test:generators`. The smoke test generates all variants into a temporary directory, checks duplicate/input protection, and compiles the generated code against the project. Keep templates and the example feature consistent, but do not generate CRUD methods against invented contracts.

Run `pnpm format` after generation and add meaningful behavior tests as the module gains real functionality.
