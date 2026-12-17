# Contributing

Read [the workflow SOP](docs/WORKFLOW.md) before your first task and follow [AGENTS.md](AGENTS.md) when using a coding agent.

1. Start from a task with clear acceptance criteria and an owner.
2. Create `feat/<task-id>-<short-description>` or `fix/<task-id>-<short-description>` from the project integration branch.
3. Keep the change focused. Use `pnpm generate` for repeated scaffolds and existing components for UI.
4. Commit with Conventional Commits: `feat(tasks): add status filtering`. Husky checks staged files and commit messages in Git checkouts.
5. Run `pnpm check`, `pnpm build`, and relevant E2E tests. Include observed results and relevant screenshots in the PR.
6. Self-review the entire diff, then request mentor review. Address feedback and resolve conversations explicitly.
7. Merge according to the real project's branch policy. Interns do not self-approve changes to protected branches.

`pnpm install` installs hooks when `.git` exists. For a ZIP download, initialize Git when ready, then run `pnpm prepare`. CI remains the shared gate; local hooks are not a security boundary.

Do not commit `.env.local`, credentials, build output, test reports, or real customer records. The `.env.example` file is documentation and contains only safe examples.
