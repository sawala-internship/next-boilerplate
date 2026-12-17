---
name: design-slicing
description: Turns a UI design (Stitch, Figma, or screenshots) into a working page in this repository. Use when asked to slice, implement, or build a screen or page from a design. Writes a plan first and waits for approval.
---

# Design slicing

Turn one designed screen into one reviewable page. The skill has two gates where a person decides: the plan, and the final review.

## 1. Read

Read, in this order:

1. The issue, including its acceptance criteria.
2. The matching section of `docs/PRD.md`.
3. `AGENTS.md`, especially "UI components" and "Design quality".
4. `docs/design/README.md`, then the images for this screen.

Work on one screen. Do not start on the next one.

## 2. Get the design

Use the first source that works:

1. **Stitch MCP**, if connected. Get this screen only, and use its HTML for text, sizes, spacing, and colors.
2. **HTML exports** in `docs/design`, if present.
3. **Screenshots** in `docs/design`. They are 1x captures, so one image pixel is one CSS pixel.

The HTML is a measurement source. Do not paste it into the project: it carries its own class names, inline values, and unlabeled controls.

If a source fails, move to the next one and mention it in the plan. Do not keep retrying.

## 3. Map

List every visible element, then match each one:

- Color, radius, and font to a token in `src/app/globals.css`.
- Control or repeated block to a component in `src/components/ui`.
- Not installed, but available in shadcn/ui: plan to add it.
- Anything else: plan a small custom component, with the reason.

Look for conflicts while mapping: text that contradicts the PRD, a state the PRD needs but the design does not show, contrast below 4.5:1, touch targets under 44 px. Write them down instead of quietly fixing them.

## 4. Plan, then stop

Copy `docs/templates/PLAN.md` to `docs/plan/PLAN-<screen>.md` and fill it in. Then stop and ask for approval. Do not create or edit anything in `src/` before the plan is approved.

## 5. Build

After approval, set the plan status to `APPROVED` and work in this order:

1. Add missing shadcn/ui components and review their source.
2. Content and types in the feature folder.
3. Static layout at 390 px, section by section.
4. Wider layouts.
5. Interaction and the states from the plan.

Keep the route thin: it composes the feature. Use Server Components, and put `use client` on the smallest interactive part.

## 6. Compare

Open the page in a browser at 390 px and at 1280 px. Compare it with the design, section by section: order, text, spacing, color, and size. Fix what differs, or record it in the plan as intentional. Also check 360 px for horizontal scrolling.

If no browser is available, say so. Do not claim the page matches.

## 7. Check and hand over

1. Run `pnpm check` and `pnpm build`.
2. Walk through the page with the keyboard only.
3. Tick only the acceptance criteria that were actually verified.
4. Fill in "Result" in the plan, set it to `DONE`, and add a `CHANGELOG.md` entry.

Finish with: what was built, the real check results, differences from the design, and what a person should look at first. Do not commit, push, or open a pull request unless asked.
