# Package versions

CareConnect uses Changesets to record user-facing updates. From the repository root,
run `npm run changeset` and select the affected packages. Choose a patch for bug fixes,
a minor for backward-compatible features, or a major for breaking changes.

`npm run version-packages` applies pending changesets. It updates the package
versions and changelogs. See [the training setup](../README.md#run-a-training-session)
for running a checkout.
