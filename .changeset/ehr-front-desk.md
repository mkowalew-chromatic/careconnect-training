---
'@careconnect/ehr': minor
'@careconnect/api': minor
'@careconnect/types': minor
'@careconnect/api-client': minor
---

Rework the EHR front desk around the day's work. The tracking board opens on today, shows arrival time and a live wait with a written level (On track, Waiting, Long wait), lists checked-in patients longest wait first, and names who is next. Search matches name, MRN, phone digits or date of birth; filters apply as they change; status counts act as the filters. Check-in shows progress, reports failures, and can be undone for 10 seconds.

New walk-in finds the patient's existing chart first and only registers a new patient on request, with a required date of birth, chosen location, provider and in-person or video visit. Add patient asks for sex, marks optional fields, and shows possible existing charts (same name and date of birth, or phone) before creating one. Visit details offer the next step for the visit's status, reschedule and cancel with confirmation, and not-found and error states. Patient charts share one header with MRN, age and today's visit, open on a clinical summary (allergies, problems, medications, coverage, upcoming visit), and list visits newest first. Tasks use one name throughout and link to where the work happens.

Patients get a medical record number (`mrn`, e.g. `CC-000123`), backfilled for existing records. The API adds `GET /patients/matches`, `GET /patients/:id/summary` and `POST /appointments/:id/undo-check-in`, accepts `patientId`, `locationId` and `providerId` on walk-ins, honors the walk-in's service mode, refuses check-in, cancel and reschedule from the wrong status, and returns appointment times as ISO 8601.
