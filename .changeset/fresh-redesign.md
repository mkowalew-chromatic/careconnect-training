---
'@careconnect/design-tokens': minor
'@careconnect/design-system': minor
'@careconnect/design-system-native': minor
'@careconnect/ehr': minor
'@careconnect/portal': minor
'@careconnect/portal-mobile': minor
'@careconnect/api': patch
'@careconnect/api-client': patch
'@careconnect/types': patch
---

Redesign CareConnect with one fresh visual language across the staff EHR, the patient portal and the patient app:

- New tokens: an evergreen primary, soft service hues for front desk, clinical, labs, billing and messages, the Figtree and Geist Mono typefaces, rounded radii, soft shadows and motion timings. Light and dark themes are both mapped.
- The web and native design systems are restyled. Buttons are pills with fixed heights, badges are soft pills, and stat cards take their service hue. New pieces include the CareConnect logo, area tiles, clinician photo avatars and shared motion utilities. All motion settles on its resting frame and respects reduced motion.
- The staff EHR has a new sidebar shell with live work counts, a calmer tracking board with wait times, and a redesigned patient chart and encounter workspace.
- The patient portal home is now a "Coming up" timeline with the next visit, the care team, lab results, paperwork, refills and the balance. Booking, messages, billing and visits are restyled.
- My visits opens with one sentence naming the next visit, shows that visit on the same evergreen panel as the home page (under Today when it is today), lists the visits coming up as date rows and keeps a table only for past visits. Portal page headers no longer carry an area tile.
- Medications and Results follow the same pattern: one sentence on what matters (the next run-out, the newest result and its clinician's note), that item as the lead card with Request refill or Message, then calm rows instead of stat tiles. Results show each value against its reference range with a labelled flag, list tests still at the lab, and group older results by test.
- The patient app home follows the same timeline, and every tab is restyled.
- The seed data now tells a realistic, fully fictional story: visit reasons without test prefixes, fictional labs and pharmacies, and clinicians who match their photos.
- Stock photos are licensed stand-ins, and each one is documented in a sidecar file next to it.
