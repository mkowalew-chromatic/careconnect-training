# UI review policy

These are CareConnect's proposed checks. Record actual versions and results per change. An unavailable device stays marked unverified.

| Surface         | Target review                              | Checks                                                                                                                                    |
| --------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Staff EHR       | Desktop Chrome and Edge at 1280 px         | Find a visit, open the correct row and return focus to the queue. Check long names and dense rows.                                        |
| Patient web     | Chrome and Safari at 390 and 1280 px       | Review in-person and virtual details. Verify wrapping, keyboard activation and recovery after an error.                                   |
| Expo            | iOS and Android                            | Check booking and visit details with large text and screen reader navigation. A successful bundle alone cannot establish device behavior. |
| Shared controls | Web Storybook and affected product stories | Compare primary and secondary actions, including focus, disabled and loading states where supported.                                      |

## Manual regression record

Start with separate synthetic accounts for staff and patient work. Use deterministic fixtures for component comparisons. For each changed path, record the item ID, environment, steps, expected result, actual result and a cropped synthetic example. Mark each result pass, fail or unverified.

- Navigate by keyboard alone. Check visible focus, logical order, descriptive accessible names and the ability to escape dialogs.
- Zoom web pages to 200%. Inspect clipping and overlap. Check that status remains understandable without color and that validation messages identify the field.
- Verify the persisted result after reloading the application. A component story can demonstrate presentation without exercising API authorization or persistence.
- For a shared change, compare a second consumer and an unaffected variant. For token changes include native consumers.

## Triage

Stop the affected release for unauthorized access, a wrong-patient action or an inaccessible critical workflow. Report sensitive findings privately. For a cosmetic discrepancy, Sam confirms intent and the product owner records priority. Taylor tracks the smallest reproduction and verifies the correction against the same environment before closure.
