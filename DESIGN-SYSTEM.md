# Component ownership

Start a workflow-specific component in the app that uses it. Move it into a shared library when another consumer needs the same behavior and the public props can be independent of application state. Reusable controls, such as Button, belong in the shared libraries from the start.

| Owner          | Examples                                             | Source                                          |
| -------------- | ---------------------------------------------------- | ----------------------------------------------- |
| Web library    | Button, DataGrid, shared schedule calendar           | `packages/design-system/src/components`         |
| EHR            | Tracking board, encounter workspace, follow-up queue | `apps/ehr/src/components`                       |
| Patient portal | Appointment summary and visit planning               | `apps/portal/src/components` and `src/patterns` |
| Native library | Touch controls and screen layout                     | `packages/design-system-native/src`             |
| Mobile app     | Portal workflows                                     | `apps/portal-mobile/src/screens`                |

Import shared components through the workspace package. Keep network calls and permissions in app code. Use fixed sample data and callbacks in colocated stories. Run each affected explorer using the [README commands](README.md).

## Change a token

Edit `packages/design-tokens/tokens.json`, then run `npm run tokens`. Commit the generated CSS and native TypeScript with the source. Native dimensions convert rem units at 16 pixels per rem. Native shadows and web dark theme overrides remain platform-specific. Use `npm run tokens:check` to detect stale output.
