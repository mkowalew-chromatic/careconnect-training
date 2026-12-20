/**
 * Values that differ between CareConnect environments. Set them in the repository's root .env
 * (see .env.example). The defaults match the local training stack.
 */

/** Domain of the seeded accounts, also shown in the environment labels. */
export const CARECONNECT_DOMAIN = import.meta.env.VITE_CARECONNECT_DOMAIN || 'example.com';
