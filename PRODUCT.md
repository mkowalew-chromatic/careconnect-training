# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

The patient app in `apps/portal-mobile` is a separate Expo (iOS and Android) surface built on `packages/design-system-native`; native work on it follows the iOS and Android references.

## Users

- **Clinic staff** (front desk, clinicians such as Dr. Maya Chen, Dr. Samuel Okafor and Dr. Priya Raman, billing, practice managers, admins) use the staff EHR all day on desktop screens to run an outpatient clinic: tracking board, check-in, encounters, charting, labs, faxes, tasks, billing, reports.
- **Patients** (for example Alice Smith, Bob Johnson) use the web portal and the Expo app to book, reschedule and review visits, complete intake paperwork, message the care team, request refills and pay bills.
- **Audiences of the demo itself:** Chromatic prospects watching sales and SE demos, and trainees learning Storybook and Chromatic. Both matter equally: it must read as a credible, high-end real healthcare product at first glance, and stay a clean, predictable surface for visual testing exercises.

## Product Purpose

CareConnect is a fictional outpatient care platform: staff schedule and run visits in the EHR, patients plan and follow their care in the portal and the app. It exists as a realistic Storybook and Chromatic training and demo codebase. Success: a viewer believes it is a real, well-funded clinical product, and every component and workflow is exercised by stories that snapshot cleanly.

## Positioning

One shared token source drives a web design system, a native design system and three apps, so a single change is visible across staff and patient surfaces, web and native. That cross-surface reach is what the demo shows off.

## Operating Context

- Staff: long shifts at desktop workstations in exam rooms and front desks, dense queues, frequent glances, interruptions; light and dark themes.
- Patients: phones and laptops at home, occasional use, often anxious or unwell, sometimes with large text.
- Demo: Storybook explorers (web design system :6006, EHR :6007, portal :6008, Expo Storybook), Chromatic builds and visual diffs, local stack via `npm run dev`.

## Capabilities and Constraints

- Monorepo: Express + SQLite API, staff EHR (Vite/React), patient web portal (Vite/React), Expo patient app; `@careconnect/types`, `@careconnect/api-client`.
- Tokens: `packages/design-tokens/tokens.json` generates web CSS and native TypeScript (`npm run tokens`).
- Reusable controls live in the design systems; workflow components live in the apps.
- Light and dark themes are both supported and must stay supported.
- Storybook must keep working for all explorers; run `npm run build`, `npm run typecheck`, `npm run build-storybook`; add changesets for user-facing changes.
- Backlog items in `docs/product/backlog.md` (CC-103 long names, CC-104 dark mode, CC-105 mobile card wrapping, CC-112 button spacing, and others) may be resolved as part of the redesign; training material referring to them will need rewriting afterwards.

## Brand Commitments

- Name: CareConnect. The December 2026 redesign replaced the earlier teal/orange Instrument Sans look.
- Visual direction confirmed by the owner: a fresh, modern healthcare app with a professional typeface (Figtree), sentence-case editorial headlines, softer rounded surfaces, real clinician photography and rich motion. A signage-style rendition (navy band, condensed uppercase labels, square plates) was built and rejected as generic and AI-made; do not return to it.
- Craft and tone reference (not brand): a large US health system site, bswhealth.com. Never copy its name, logo or palette.
- Synthetic data only; accounts use example.com.

## Evidence on Hand

- Seeded synthetic patients, staff, appointments, claims, labs and messages in the API seed and in story fixtures.
- Clinician and clinic photographs are licensed Unsplash stand-ins with provenance sidecars (`apps/portal/src/assets/photos/*.jpg.json`); the people pictured are not the fictional clinicians named in demo data.
- No real customers, testimonials, certifications or clinical claims: never invent them (no HIPAA/SOC 2 badges, no outcome stats).

## Product Principles

1. Clinical clarity first: status, time, and the next action are readable at a glance.
2. One system across staff and patient, web and native, visibly derived from shared tokens.
3. Calm under load: dense where staff need density, gentle where patients need reassurance.
4. Every state is designed: loading, empty, error, long content, large text, dark theme.
5. Real enough to demo: authored, synthetic data at full fidelity.

## Accessibility & Inclusion

WCAG 2.1 AA: visible keyboard focus everywhere, contrast in both themes, large-text wrapping on mobile, accessible names preserved.
