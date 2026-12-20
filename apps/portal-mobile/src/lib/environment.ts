/**
 * Values that differ between CareConnect environments. Expo reads EXPO_PUBLIC_ variables from
 * apps/portal-mobile/.env or the shell (see the root .env.example). The defaults match the local
 * training stack.
 */

/** Domain of the seeded accounts. */
export const CARECONNECT_DOMAIN = process.env.EXPO_PUBLIC_CARECONNECT_DOMAIN || 'example.com';

/** Port of the local API when EXPO_PUBLIC_API_URL is not set. */
export const LOCAL_API_PORT = process.env.EXPO_PUBLIC_API_PORT || '5500';
