---
version: 1
slug: 'src-index-ts'
primary_target: 'src/index.ts'
related_targets: []
---

# CareConnect redesign: all surfaces

Scope: shared tokens, web design system, native design system, staff EHR, patient portal, Expo patient app. Replacement visual world (redesign). Light and dark themes.
Mode: Operate (EHR, portal, mobile app). Showpieces: EHR Tracking Board, EHR Encounter/chart, Portal home + booking, Mobile tabs.
Audience: clinic staff (desktop, all day), patients (phone/laptop, occasional, anxious), plus demo viewers (Chromatic prospects and trainees).
Must not feel: template SaaS, playful/consumer wellness, cramped legacy EHR, AI-made (all-caps condensed shouting, colour band on every panel, icon-tile + title + subtitle + chevron rows everywhere).
Wanted: rich, purposeful motion and time-dependent visuals (live clocks, countdowns, ticking waits) that show how Chromatic handles them; stories deterministic through fixed `now` props and Chromatic's animation pausing; one LiveClock story per showpiece on the real clock.
Craft and tone reference (bar, not brand): a large US health system site (bswhealth.com): geometric sans in sentence case, service hues per care category, cost and hours upfront, restrained radii, everyday photography. CareConnect keeps its own name, mark and palette.
Backlog defects CC-102, CC-103, CC-104, CC-105, CC-112 are fixed as part of the redesign.
History: the first rendition ("Hospital signs") was built and rejected by the user as generic; this contract replaces it.

## Direction contract

THESIS: CareConnect is a calm, modern health system you would trust with your family: editorial sentence-case headlines that speak to the person, real clinicians in real photographs, and soft rounded surfaces that let one thing lead per screen. It refuses both the grey one-blue-accent clinic dashboard and the shouting, boxed UI-kit look.

OWN-WORLD: Sage-white ground, white rounded surfaces (14-20px), an evergreen primary with mint, sky, amber, coral and lilac service hues as soft tints with deep inks (front desk, clinical, labs, billing, messages). Figtree for every headline and label in sentence case (600-650, tight tracking), Geist Mono for identifiers. Pill buttons, initials avatars on hue tints, photographs of clinicians framed in rounded panels.

STORY: Staff see who is waiting, for how long and where, and take the next action. Patients are told in one sentence what is next for them, see who they will meet, and act: check in, reschedule, message, pay.

FIRST VIEWPORT: Portal (approved comp .impeccable/mocks/decision/fresh-portal-home-v2.png): floating pill navigation, the greeting "Hi {name}. Here's what's coming up." with quick-action pills (Book a visit, Message care team, Request refill), an evergreen next-visit panel with date and time large, countdown chip, Check in early / Reschedule / Directions, and the clinician photograph; under it "Your care team" with photo avatars; beside it a "Coming up" timeline with a live Today marker (results with the clinician's quote, paperwork progress, visits, medication run-out with Request refill, balance with Pay). Mobile stacks the same pieces. EHR: light sidebar, search pill and live clock, headline, four soft stat panels led by longest wait (coral when long), the queue with initials avatars, wait tracks and hue status pills.

FORM: Pinned by the user after a rejected first rendition and an abandoned re-roll: "go with the fresh direction, but use a better more professional font" (sketches .impeccable/mocks/decision/fresh-portal-figtree.html, fresh-ehr-figtree.html), reference "bswhealth.com". seed: none (pinned)

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
