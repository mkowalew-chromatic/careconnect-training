# Contributing to CareConnect

Use Node 24 with npm 11.19.0 and run `npm ci` from the root. The install activates a local Husky hook in Git checkouts. It runs lint-staged and scans staged files for secrets. The first install and dependency audits require registry access. Clinic sessions use local data.

Create a short-lived branch from `main`. Keep a shared component change and its consumers together. Add a changeset with `npm run changeset` for user-facing changes. Select the workspaces you modified and let Changesets handle version numbers.

## Before review

| Command                                       | Purpose                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------- |
| `npm run graph`                               | Inspect dependencies                                                             |
| `npm run lint` or `npm run lint:fix`          | Check TypeScript, React hooks, accessibility rules and import boundaries         |
| `npm run format` or `npm run format:check`    | Apply or check formatting                                                        |
| `npm run affected -- --base=main --head=HEAD` | Build and typecheck changed workspaces and downstream consumers once main exists |
| `npm run build-storybook:mobile`              | Export the native explorer for iOS and Android                                   |
| `npm run security:check`                      | Scan files locally and query npm advisories                                      |
| `npm run verify`                              | Run the full set of required local checks                                        |

After editing a shared package, restart the consuming app with the root command to rebuild dependencies. The individual workspace dev commands bypass Nx. If a web port is occupied, stop the conflicting process. The browser origin checks assume ports 4000 and 4001.

## Manual checks

Use a fresh demo directory. Book a visit as Alice, find it in the EHR, then check the appointment from the portal. Verify Bob's visits stay separate. Compare billing access for the billing and manager accounts. Reload both web apps before signing out to confirm their sessions are independent. For UI changes, run the affected stories and check keyboard operation and narrow layouts. Open native screens in Expo when changing mobile behavior.

This training repository intentionally omits automated unit and browser suites. A green build checks compilation and packaging. Include the manual checks you actually performed and any gaps in your pull request.

The workflow checks the entire repository for quality and security and uses Nx affected projects for pull-request builds. Main and merge queues run all build targets. GitHub branch protection and required reviews are repository settings. The local files do not enable them.
