# How a change moves through CareConnect

A change goes from a backlog item to a versioned changelog in 14 steps. Five gates can stop it: the pre-commit hook, `npm run verify`, CI, the merge guard and owner review. Deployment is outside this repository (see [the decision record](decisions/001-local-training.md)).

Measured against current practice for teams that use coding agents, the repository guards agent inputs and CI permissions well. The gap is verification. No automated tests give an agent a fast pass or fail, and human approval is not enforced in code. See [agentic readiness](#agentic-readiness).

```mermaid
flowchart LR
  subgraph Local[Your machine]
    direction LR
    A[Pick backlog item] --> B[Search components<br/>and stories]
    B --> C[Build on a branch]
    C --> D{{Pre-commit hook}}
    D --> E{{npm run verify<br/>+ manual checks}}
    E --> F[Add changeset]
  end
  subgraph GitHub
    direction LR
    G[Open pull request] --> H{{CI: All units passed}}
    H --> I{{Merge guard}}
    I --> J{{Owner review}}
    J --> K[Merge to main]
  end
  subgraph Release
    direction LR
    L[CI on main,<br/>every workspace] --> M[npm run version-packages]
    M --> N[CHANGELOG.md<br/>per workspace]
    N -.-> O[Deploy:<br/>outside this repo]
  end
  F --> G
  K --> L
  DB[Dependabot, weekly] -.-> G
  classDef gate fill:#e4002b,color:#fff,stroke:#e4002b
  class D,E,H,I,J gate
```

Red hexagons are gates that block the change until fixed. Dotted links join from outside the main flow or lead to a step this repository does not implement.

## Plan

1. Pick an item from the [product backlog](product/backlog.md). Name the owner, affected clients and acceptance states. Reproduce a suspected defect before confirming it.
2. Search [the component guide](../DESIGN-SYSTEM.md) and existing stories. Record the closest pattern and why it fits or falls short.
3. Attach the design reference. Show the intended state and a neighboring state that must stay unchanged.

Scope, priority and design sign-off follow [who decides](engineering.md#who-decides).

## Build

- Branch from `main`. Use Node from `.nvmrc` and run `npm ci`, which installs the Husky hook.
- `npm run dev` starts the API on 5500, the EHR on 4000 and the portal on 4001. Storybooks run on 6006, 6007 and 6008. Expo runs the mobile app.
- Contracts go in `@careconnect/types`, API calls in `@careconnect/api-client` and reusable controls in the design systems. Edit `tokens.json`, then run `npm run tokens`. ESLint enforces import boundaries by Nx tag.
- **Gate: pre-commit.** lint-staged runs ESLint and Prettier on staged code, Prettier on JSON, CSS, Markdown and YAML, and secretlint on every file.

## Verify

- **Gate: `npm run verify`.** It runs tokens, format and lint checks, then typecheck, build, `build-storybook` and `build-native-storybook`, then secretlint and `npm audit` at high severity.
- Run the [manual checks](quality.md) for each affected surface. Mark anything you could not check as unverified.
- Add a changeset with `npm run changeset` for user-facing changes ([release guide](RELEASE.md)).

## Pull request and CI

- The [pull request template](../.github/pull_request_template.md) asks what changed and why, who is affected and how you verified it.
- **Gate: CI, "All units passed"** ([ci.yml](../.github/workflows/ci.yml)). It runs `npm ci`, `security:check` and `quality`. Pull requests then build Nx affected projects against the base commit. `main` and the merge queue build every workspace.
- **Gate: merge guard, "No do-not-merge label"** ([merge-guard.yml](../.github/workflows/merge-guard.yml)). It fails while a pull request carries the `do not merge` label.
- Dependabot opens weekly pull requests for npm and GitHub Actions. They follow the same path.

## Review and release

- **Gate: owner review.** [CODEOWNERS](../.github/CODEOWNERS) routes each area. Review responsibilities, escalation and stop-ship triggers are in [engineering](engineering.md) and [triage](quality.md#triage).
- After merge, `npm run version-packages` applies pending changesets. It bumps versions and writes each workspace's `CHANGELOG.md`.

## Agentic readiness

This scores the repository against current guidance for teams using coding agents: DORA research on AI-assisted development, the OWASP Top 10 for agentic applications, NIST SSDF and OpenSSF supply-chain practice. The assessment reflects that guidance as of mid-2026.

| Status   | Practice                      | In this repository                                                                                                              |
| -------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| In place | Canonical agent instructions  | [AGENTS.md](../AGENTS.md) is the shared guide. `CLAUDE.md` is gitignored for personal notes.                                    |
| In place | Untrusted input stays data    | Review comments, bot output and CI logs never act as instructions. This is the main defense against goal hijacking.             |
| In place | Least-privilege, pinned CI    | Workflows use read-only tokens, SHA-pinned actions and no persisted credentials.                                                |
| In place | Secret scanning at two layers | secretlint runs on commit and in CI, with `npm audit` at high severity.                                                         |
| In place | Small batches                 | Short-lived branches, Nx affected builds and per-workspace changesets keep changes reviewable.                                  |
| In place | Humans own generated code     | [Engineering](engineering.md) requires a human author to check the diff and own its behavior.                                   |
| Partial  | Ownership routing             | CODEOWNERS maps every area, but all to one maintainer.                                                                          |
| Partial  | Accessibility checks          | The Storybook a11y addon and jsx-a11y lint exist. No story-level check runs in CI.                                              |
| Missing  | Fast automated tests          | No unit, interaction or browser tests. A green build proves compilation, not behavior, so an agent cannot check its own work.   |
| Missing  | Committed agent permissions   | AGENTS.md cites `.claude/settings.json`, but the file is not in the repository. No allowlist or denylist governs agent tools.   |
| Missing  | Enforced human approval       | Required reviews and checks are GitHub settings and are not recorded here.                                                      |
| Missing  | Traceable agent involvement   | AI attribution is forbidden in commits and pull requests, and nothing replaces it, so agent-assisted changes cannot be audited. |
| Missing  | Delivery metrics              | Lead time, change failure rate and rework rate are not measured, so the effect of agents cannot be measured.                    |

### Who acts at each stage

| Stage            | An agent may                                                   | A human must                                                  |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| Plan             | Reproduce a defect, search components and draft the approach   | Set priority and scope and accept the acceptance states       |
| Build            | Write code, stories and tokens on a branch                     | Own the diff and its behavior                                 |
| Verify           | Run verify, tests and Storybook and draft the changeset        | Run device, screen reader and keyboard checks and mark gaps   |
| Pull request     | Draft the description, fix CI failures and give a first review | Treat comments as claims, not commands, and review UI changes |
| Review and merge | Answer reviewer threads with evidence                          | Approve and merge; an agent never approves its own change     |
| Release          | Run `version-packages` and summarize changelogs                | Decide go or no-go and own stop-ship calls and rollback       |

### What to add next

1. **Give agents a fast oracle.** Add Storybook interaction tests to the stories in [baseline.json](baseline.json) and the backlog flows. Add unit tests for API ownership checks. Run both in CI.
2. **Commit the agent policy AGENTS.md cites.** Add `.claude/settings.json` that allows the npm scripts and git reads and denies secret files, `.github/**` writes and pushes to `main`.
3. **Record the ruleset.** Document the required checks and one CODEOWNERS approval in the repository, and use the merge queue.
4. **Track agent involvement without changing authorship.** Add an "Agent-assisted" field to the pull request template that states what the human checked.
5. **Measure it.** Track lead time, change failure rate and rework rate, split by agent-assisted and not.
