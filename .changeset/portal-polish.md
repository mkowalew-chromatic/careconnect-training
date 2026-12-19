---
'@careconnect/portal': patch
---

Polish the patient portal for release:

- Every page now shares one content width, a page header with breadcrumbs above the title, and sentence-case copy.
- The booking flow shows a labelled step indicator and groups times by day.
- Booking now ends on a confirmation screen with the visit summary and next steps.
- Raises secondary and muted text contrast inside the portal and on the login screen to WCAG AA. The shared design tokens are unchanged.
- Line icons replace the emoji on the home tiles.
- Inline styles moved into shared portal classes.
- Production builds no longer show the environment labels in the header and footer.
