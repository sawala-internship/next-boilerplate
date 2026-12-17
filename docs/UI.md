# UI and interaction guidelines

Use the committed shadcn/ui primitives in `src/components/ui`, backed by Radix. They are repository-owned source, not a second styling framework. `components.json` describes the aliases and Tailwind configuration.

To add a component, use the reviewed CLI version:

```bash
pnpm dlx shadcn@4.23.1 add tooltip
```

Check `src/components/ui` first, then shadcn/ui, and write a custom component only when neither has it. The full rule is in [AGENTS.md](../AGENTS.md) under "UI components", and the visual rules are under "Design quality".

Review the added source and dependencies. Keep direct versions pinned and normalize class-name imports through `@/lib/utils`. Do not overwrite an already customized primitive without reviewing its diff. Run formatting, lint, type checking, and relevant UI checks afterwards.

## Visual conventions

Use semantic color tokens from `src/app/globals.css` for shared UI. Keep typography readable, spacing consistent, and contrast sufficient in both themes. Reserve compact text for secondary metadata. Avoid hardcoded repeated colors in feature UI; the starter shell's fixed brand colors are intentional.

Use buttons for actions and links for navigation. Icon buttons require an accessible name. Status must include a visible text label, not color alone. Respect reduced-motion preferences.

## State checklist

| State              | Expected behavior                                               |
| ------------------ | --------------------------------------------------------------- |
| Loading            | A meaningful skeleton/status; do not flash an empty result      |
| Empty collection   | Explain what is empty and offer the relevant first action       |
| No filter results  | Explain the filter state and allow clearing it                  |
| Initial failure    | Show an actionable error and a retry for a safe read            |
| Background failure | Retain stale data, disclose the failure, allow retry            |
| Submitting         | Disable duplicate submission and relevant dismiss actions       |
| Write failure      | Keep values/dialog open, show the error, never announce success |
| Write success      | Confirm success and refresh the relevant data                   |
| Permission denied  | Explain the restriction according to the real auth flow         |

## Forms and dialogs

Use RHF + Zod. Label every input and associate field errors through `aria-describedby` and `aria-invalid`. Use `Controller` for custom controls. Provide defaults, required-field hints, keyboard submission, and visible submitting feedback. Client validation improves UX; backend validation remains authoritative.

Use Radix dialogs for focus trapping and keyboard dismissal. Include a title and description. Confirm destructive actions with the target's name and consequences. Cancellation must not perform the mutation. Prevent accidental repeated requests while pending. For a complex unsaved form, add a documented discard policy.

## Responsive and accessibility review

Check mobile, tablet, and desktop. Wide tables may scroll inside their own container; the page should not overflow. Keep critical actions discoverable on small screens. Check long text, zoom, keyboard focus, screen-reader names, escape behavior, and return focus after a dialog closes.

The shell includes a skip link, semantic navigation, route state, a mobile menu, and a theme toggle. An application shell is not an auth guard. Add project-specific accessibility and permission verification when adapting it.
