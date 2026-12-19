---
'@careconnect/ehr': minor
'@careconnect/api': minor
'@careconnect/types': minor
'@careconnect/api-client': minor
---

Make EHR charting safe to sign.

**Signing**

- "Review and sign" opens a summary of the note with a list of what is missing. "Sign note" stays disabled until the chief complaint or HPI, the assessment, the plan and the allergy status are recorded and every field has saved.
- Signed notes show who signed them and when, and become read-only.
- The API refuses to change or re-sign a signed note. That includes paperwork answers and AI scribe drafts.

**Charting**

- Nurses can record vitals with units, range checks and flags. Recorded vitals show plain labels, BMI and who recorded them.
- Allergies are a structured list (substance, reaction, severity) with an explicit "No known drug allergies" option. The allergy status shows in the encounter header. Paperwork answers add to the list instead of replacing it.
- Prescriptions use structured fields: medication search, dose, route, frequency, quantity, refills and pharmacy. The prescriber reviews before sending. A medication that matches a recorded allergy needs an explicit override.
- Lab orders search a test catalog and warn about duplicates.
- Fields save on change, show "Saving…", "Saved" or "Not saved" with Retry, and keep typed text when a save fails.
- Saving one chart section can no longer erase another.
- The 20 section pills become a grouped section list with completion marks.

**Shared types:** `@careconnect/types` adds vital definitions and range checks, allergy types, lab and medication catalogs, and the signing requirements.

**Roles and walk-ins**

- Billing-only users start on Claims, and clinical pages are hidden from them.
- Walk-ins without a chosen location go to Main Clinic, as the portal tells patients.
