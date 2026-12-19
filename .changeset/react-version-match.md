---
'@careconnect/ehr': patch
'@careconnect/portal': patch
'@careconnect/portal-mobile': patch
'@careconnect/design-system': patch
'@careconnect/design-system-native': patch
---

- Fix blank EHR and portal pages after `npm run dev`: `react` was bumped to 19.3.1 while `react-dom` stayed at 19.2.3, and React refuses to start when the two differ. `react` is back to 19.2.3, the version Expo SDK 57 and React Native 0.86's renderer expect, and a root `overrides` entry keeps `react` and `react-dom` on one shared version.
