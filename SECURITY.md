# Security and data handling

CareConnect is a local training environment with public demo credentials. Use invented records only. Never enter real patient information, billing details or organizational credentials. Keep the clinic off public networks. SQLite and its backups are ordinary unencrypted local files.

## Access

Web apps use same-origin Vite proxies. The API checks the browser origin when present, requires a custom client header and does not grant cross-origin access. Each web app has a separate HttpOnly, SameSite=Strict cookie scoped to `/api`. Cookies are shared between ports on the same host, so run only trusted local services. Loopback HTTP is for local development.

The API keeps random sessions in memory for up to eight hours. Logout revokes the current session. Stopping the API ends all sessions. Expo uses SecureStore for its bearer credential. Only patient logins are accepted from the mobile client. See [phone setup](apps/portal-mobile/README.md) before using any network listener.

The client header selects the session type. Authorization depends on the authenticated account and server-side route and ownership checks. Login throttling applies after 15 unsuccessful attempts per IP in one minute. Local web users share a proxy address.

## Dependencies and secrets

Keep secrets out of Git and public variables such as `EXPO_PUBLIC_*` and `VITE_*`. Never copy API credentials to Storybook fixtures. The example environment file documents optional shell settings. The API reads process environment variables directly.

Run `npm run security:check`. The npm audit includes development dependencies and blocks high or critical findings. Review lower-severity findings and their dependency paths before upgrading. Avoid forced downgrades. Review lifecycle scripts and lockfile changes before allowing additional packages. Dependabot proposes updates once enabled on GitHub.

Report a concern privately to the repository owner. Describe the affected workspace and observed behavior using synthetic examples. Exclude tokens and database files. For accidental disclosure, stop the API, rotate any exposed credentials and contact the owner before sharing logs.
