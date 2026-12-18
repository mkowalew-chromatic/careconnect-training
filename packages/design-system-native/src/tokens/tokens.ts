import { colors, fontSize, space, radius } from '@careconnect/design-tokens';
export { colors, fontSize, space, radius };
/** Approximations of --cc-shadow-sm / -md / -lg (rgba(26, 35, 50, …)). */
export const shadow = {
  sm: {
    shadowColor: colors.text,
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  md: {
    shadowColor: colors.text,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  lg: {
    shadowColor: colors.text,
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;

export const tokens = { colors, fontSize, space, radius, shadow } as const;
