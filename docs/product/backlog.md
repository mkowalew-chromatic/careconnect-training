# Product backlog

These are fictional requests for investigation. Reproduce suspected defects before classifying them as confirmed. Use the [review policy](../quality.md) to record results.

| ID     | Request and owner                           | Acceptance criteria                                                                                                                            |
| ------ | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| CC-101 | Design systems · Update primary buttons     | Provide before and after examples for default and small sizes. Ghost buttons retain their existing appearance. Focus remains visible.          |
| CC-102 | Portal · Clarify booking confirmation       | Show date, time and visit type before submission. A failed request preserves selections and permits retry.                                     |
| CC-103 | EHR · Handle long patient names             | In the appointment queue a long synthetic name leaves both actions reachable. Staff can recover the full name.                                 |
| CC-104 | Design systems · Evaluate dark mode         | Map surface and text roles to semantic tokens. Show keyboard focus and status in both themes and identify native dependencies.                 |
| CC-105 | Mobile · Improve appointment cards          | Large text wraps without hiding the primary action. Verify on both iOS and Android.                                                            |
| CC-106 | Accessibility · Review keyboard navigation  | Open a visit with the keyboard and verify visible focus throughout. Document any trap with exact keystrokes.                                   |
| CC-107 | Platform · Audit form reuse                 | Inventory equivalent controls and migrate one candidate if justified. Preserve accessible names and validation.                                |
| CC-108 | Developer experience · Review CI scope      | Compare affected projects for a portal-only change and a shared control edit. Record actual commands and cache state before proposing savings. |
| CC-109 | Security · Evaluate external review         | Inventory output from a synthetic story build. Document recipients, access and deletion. Leave unresolved items with an owner before sharing.  |
| CC-110 | EHR · Draft a follow-up action              | Reuse an existing control. Document the component search and verify the resulting keyboard interaction, including any generated code.          |
| CC-111 | Quality · Review network states             | Show loading, empty and recoverable error separately. A retry must not create a duplicate appointment.                                         |
| CC-112 | Quality · Investigate shared button spacing | Compare both appointment consumers below. Identify which differences are intended and repeat the checks after correction.                      |

## CC-112 investigation brief

Staff report that a compact row may crowd the action column after a spacing change. Reproduce with synthetic data before proposing a fix.

- EHR Storybook, Clinical/AppointmentQueue, SingleRow. Compare the small primary action with the ghost action.
- Portal Storybook, Components/AppointmentSummaryCard, LongDetails. Check the default primary action at narrow width.

Both consumers import Button from the web design system. A change scoped to small primary actions should preserve the default portal action and the EHR ghost action. Confirm which selector controls the result and attach before and after evidence. A shared web CSS edit alone does not demonstrate an Expo change.

### Verify the portal consumer

Sign in to the patient portal and book a future appointment if none exists. Return to the home page. The next visit card should show the earliest future prebooked visit, including its local date and time. Compare it with AppointmentSummaryCard in portal Storybook at the same width. Tab to View visit and press Enter. Verify the appointment ID in the destination matches the selected visit. The isolated story checks the callback, while the portal exercises routing and data access. With no upcoming visit, the home page should still offer booking and My Visits.
