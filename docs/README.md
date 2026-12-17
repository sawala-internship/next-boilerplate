# Engineering playbook

This playbook describes the implemented boilerplate. Documents in `templates/` are blank starting points for future work, not active requirements.

| Document                          | Use it for                                          |
| --------------------------------- | --------------------------------------------------- |
| [ONBOARDING](ONBOARDING.md)       | Environment, first task, mentor checkpoints         |
| [ARCHITECTURE](ARCHITECTURE.md)   | Modules, boundaries, data/state flow                |
| [CONVENTIONS](CONVENTIONS.md)     | Names, TypeScript, imports, dependencies            |
| [WORKFLOW](WORKFLOW.md)           | Daily development and PR SOP                        |
| [AI_WORKFLOW](AI_WORKFLOW.md)     | Prompting, reviewing AI output, context hygiene     |
| [API](API.md)                     | HTTP contract, integration, auth decisions          |
| [UI](UI.md)                       | Components, forms, accessibility, responsive states |
| [GENERATORS](GENERATORS.md)       | Plop commands, output, extension rules              |
| [TESTING](TESTING.md)             | Unit/component/browser tests and CI                 |
| [COMMANDS](COMMANDS.md)           | Executable commands and expected behavior           |
| [PROJECT_SETUP](PROJECT_SETUP.md) | Adapting the starter for a real project             |

For a small bug, an issue and acceptance criteria are enough. For a larger feature, copy the relevant [PRD](templates/PRD.md), [technical spec](templates/TECHNICAL_SPEC.md), [UI spec](templates/UI_UX_SPEC.md), [implementation plan](templates/PLAN.md), and [task list](templates/TASKS.md) into a feature-specific documentation folder. Record durable tradeoffs with an [ADR](templates/ADR.md).
