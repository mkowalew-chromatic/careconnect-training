/**
 * Values that differ between CareConnect environments. Set them in the repository's root .env
 * (see .env.example). The defaults match the local training stack.
 */

/** Domain of the seeded accounts, also shown in the environment labels. */
export const CARECONNECT_DOMAIN = import.meta.env.VITE_CARECONNECT_DOMAIN || 'example.com';

/** Note under the sign-in form. Local development builds fall back to a training label. */
export const SIGN_IN_NOTE: string | undefined =
  import.meta.env.VITE_CARECONNECT_SIGN_IN_NOTE || (import.meta.env.DEV ? 'Local training environment' : undefined);
