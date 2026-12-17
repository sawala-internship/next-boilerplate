# Adapting the starter for a real project

This checklist is completed with the project mentor/backend owner before release. It is not a claim that the starter already implements these decisions.

## Product and team context

- [ ] Replace package name, site metadata, icons, shell copy, and README introduction.
- [ ] Identify the project owner, backend owner, reviewers, integration branch, and release owner.
- [ ] Write the initial PRD/acceptance criteria and feature scope.
- [ ] Remove or adapt the sample task feature and overview. Remove its demo repository when no longer needed.
- [ ] Ensure actual project documentation replaces assumptions and template placeholders.

## API and auth

- [ ] Confirm endpoint, pagination, response/error contracts, and schema validation.
- [ ] Set `NEXT_PUBLIC_DATA_SOURCE=api` and a non-secret API URL for each environment before building.
- [ ] Implement the agreed session strategy, expiration, logout, permissions, and user-scoped cache behavior.
- [ ] Verify backend authorization, CORS, cookie/CSRF requirements, and server-only credentials where applicable.
- [ ] Map agreed field errors; retain request IDs without logging sensitive payloads.
- [ ] Replace client-side collection filtering with API queries when data size requires it.
- [ ] Verify that unavailable API/auth configuration fails explicitly and never falls back to demo data.

## Quality and release

- [ ] Add real-project integration/E2E journeys and test-account ownership. Keep demo tests only while the example exists.
- [ ] Run `pnpm check`, `pnpm build`, relevant browser journeys, and responsive/accessibility review.
- [ ] Configure branch protection requiring CI and mentor review; choose merge/release policy.
- [ ] Set the deployment provider, build/start commands, build-time public variables, and server secrets if introduced.
- [ ] Confirm the runtime, environment separation, domain/TLS, security headers appropriate to the project, logging/monitoring, rollback, and release verification.
- [ ] Document operational ownership and handover instructions.

The starter does not provision infrastructure, publish a website, create a database, or add authentication automatically. Those choices follow the real project's requirements and should be verified on that project's environment.
