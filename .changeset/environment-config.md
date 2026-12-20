---
'@careconnect/ehr': patch
'@careconnect/portal': patch
'@careconnect/portal-mobile': patch
---

Read the account domain and local API port from environment variables instead of hard-coding them. The web apps use `VITE_CARECONNECT_DOMAIN`, `VITE_CARECONNECT_SIGN_IN_NOTE` and `PORT` from the root `.env`; the Expo app uses `EXPO_PUBLIC_CARECONNECT_DOMAIN` and `EXPO_PUBLIC_API_PORT`. Defaults are unchanged.
