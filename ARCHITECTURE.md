# Architecture

Each checkout has a local Express API and SQLite database. Web apps call `/api` through their own development servers. Expo uses an absolute API URL. Clients share the API client and TypeScript contracts. Only the API opens SQLite.

```mermaid
flowchart LR
  EHR --> Web[Web design system]
  Portal --> Web
  Expo --> Native[Native design system]
  Native --> Tokens
  Web --> Tokens
  EHR --> Client
  Portal --> Client
  Expo --> Client
  Client --> Types
  Client -. HTTP .-> API
  API --> Types
  API --> SQLite
```

Solid arrows show dependencies. The dotted connection is a runtime request. The API and client share contracts without importing one another. Each application owns its screens and workflow logic. See the [component guide](DESIGN-SYSTEM.md).

Nx reads workspace dependencies and project tags from package manifests. The ESLint configuration restricts imports by project tag. A token change reaches both libraries and all UI clients. An EHR-specific change stays in the EHR. Story-only changes may mark downstream workspaces affected, while production build inputs exclude stories to allow cache reuse. Typechecking still covers stories.

The workspace uses local caching. Vite and Expo configuration contribute to a digest rather than being printed in build logs. See [the decision record](docs/decisions/001-local-training.md).
