# How CareConnect ships changes

CareConnect is a fictional outpatient software company. These team responsibilities and review policies describe the simulated organization. The local checkout has no release destination.

## Who decides

Jordan Ellis, VP of Engineering, sets capacity and release priorities. Cameron Davis, product manager, defines the outcome and decides which workflows belong in scope. The owning engineer records the decision and any unresolved risk in the change request.

| Area                       | Owner                                   | When to involve another team                                                                                                         |
| -------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Frontend platform          | Alex Morgan                             | Agree on conventions across products with Jamie Chen, senior frontend engineer.                                                      |
| EHR                        | Riley Foster, engineering manager       | Ask the API team to review changes to staff permissions or visit state.                                                              |
| Patient portal             | Patient web engineering                 | Coordinate booking contracts with mobile engineering.                                                                                |
| Expo                       | Drew Martinez, mobile engineering lead  | Share tokens with web and review native controls on devices.                                                                         |
| Shared controls and tokens | Priya Shah, design systems              | Sam Rivera, product designer, confirms intended appearance. Avery Williams, digital accessibility lead, reviews interaction changes. |
| API, contracts and client  | Backend engineering                     | Morgan Patel, application security architect, reviews changes to data access.                                                        |
| CI and developer tooling   | Casey Nguyen, developer experience lead | Consult affected owners before changing required checks.                                                                             |
| Regression strategy        | Taylor Brooks, quality engineering lead | Product teams verify individual flows. Taylor coordinates cross-product checks.                                                      |

These are review responsibilities. GitHub routes requests to the repository maintainer until real teams are available. Sydney Parker, strategic procurement manager, coordinates commercial review. Engineering documents the scope and outstanding technical risks before requesting terms.

## From requirement to review

The [lifecycle map](sdlc.md) shows every step and gate from backlog item to changelog.

1. Pick a [product item](product/backlog.md). Identify the owner, affected clients and acceptance states. Start from a clean copy and use a short-lived branch once the repository has a commit.
2. Inspect the [component guide](../DESIGN-SYSTEM.md) and existing stories before adding a control. Record the closest existing pattern and why it works or falls short. Apply the same rule to generated code. A human author checks the diff and owns its behavior.
3. Attach the design reference or a dimensioned description. Show the intended state and a neighboring state that must stay unchanged. For shared components, include a real consumer in each affected app.
4. Run `npm run verify` and the [manual checks](quality.md). Record what ran, unresolved risks and who will verify the fix. Follow the changeset guidance in [contributing](../CONTRIBUTING.md).
5. The owning team resolves defects. Design confirms intentional visual differences. Escalate disputed release risk to Jordan with the affected workflow and a rollback option. For breaking changes, document migration and coordinate consumer updates before retiring the old API.

## External services

Follow [security guidance](../SECURITY.md) and the [data flow](../ARCHITECTURE.md). Use synthetic fixtures in isolated stories. Treat local databases, backups, session material and credentials as private. A static build may include bundled fixtures, public assets and source maps. Inspect the actual output before sharing it.

For a proposed new service, record what leaves the machine, who can read it, how access can be revoked and how long copies remain. Ask Morgan to resolve unknowns before any transfer. Keep secrets outside the checkout and out of browser bundles. If a secret appears in output, stop sharing, revoke it and follow the incident process in SECURITY.md.
