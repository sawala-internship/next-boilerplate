# Development SOP

## 1. Define the task

Identify the user, outcome, acceptance criteria, scope, dependencies, and owner. Add examples for ambiguous behavior. Clarify API/auth/permission questions with the responsible owner before implementing dependent behavior. For larger work, use `docs/templates`; for a small fix, keep the context in the issue.

Acceptance criteria must be observable: “A failed save keeps the form values and shows an error” is useful; “the form works” is not.

## 2. Prepare

Sync the project's integration branch without rewriting another person's work. Create a focused branch such as `feat/SW-123-task-filter`. Read relevant docs and trace the closest existing feature. Check `package.json` and the actual API contract. State the implementation approach and record material assumptions.

## 3. Implement

Use Plop for repeated scaffolds. Work in small vertical slices that connect UI, validation, service, and state. Reuse primitives and existing patterns. Handle loading, empty, unavailable, submitting, success, and permission states that apply to the feature. Never replace a failing integration with unlabeled demo data.

Keep unrelated refactors and dependency upgrades in separate PRs. If the scope changes materially, update the task and acceptance criteria before continuing.

## 4. Verify and self-review

Run:

```bash
pnpm check
pnpm build
pnpm test:e2e  # after a demo-mode build; add the relevant project journeys
```

For changed UI, inspect mobile and desktop layouts, keyboard navigation, labels, dialogs, and error states. For an API integration, verify the real development API separately; demo tests cannot prove backend behavior. Record commands and actual outcomes. Do not remove a failing check to get a green result.

Read the entire diff. Remove debugging output, unrelated files, sensitive records, and generated build artifacts. Confirm that changed behavior and documentation agree.

## 5. Pull request and mentor review

Use the PR template. Lead with the problem and the resulting behavior. Link the task, list the acceptance criteria, include relevant screenshots, and report validation and known limits. Mention AI assistance and what you personally checked when relevant.

The author must be able to explain data flow, errors, permissions, and tradeoffs. A mentor reviews requirements, maintainability, failure behavior, tests, and risk. Resolve feedback with code changes or a clear technical explanation. Keep an explicit follow-up issue for agreed deferred work.

## 6. Merge and handover

Follow project branch protection and release ownership. Require passing CI and the project's reviewer approval. Use a clear Conventional Commit/squash title. Confirm environment configuration and any migration/release instructions before a real release.

After merge, verify the deployed user journey according to the real project's process, update task status, and hand over any remaining actions with an owner. Publishing infrastructure is configured by the real project; this starter does not supply a deployment pipeline.

## Definition of done

- Acceptance criteria and relevant UI states are satisfied.
- The implementation respects feature boundaries, contracts, and agreed permissions.
- Meaningful tests cover changed behavior and regression risk.
- Formatting, lint, types, unit/component tests, generator checks, and production build pass.
- Relevant browser journeys pass; manual checks and limitations are reported.
- No secrets, real customer fixtures, debug artifacts, or unrelated changes are included.
- Documentation and the task are current, and required review is complete.

“Code generated” and “looks correct” do not establish completion.
