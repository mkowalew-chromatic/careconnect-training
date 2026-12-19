# Native design system

The Expo patient portal consumes these React Native components from the
`@careconnect/design-system-native` workspace. Shared colors, spacing, font
sizes, and corner radii match the web tokens.

Open the
[Expo patient portal](../../apps/portal-mobile/README.md) to check rendered
components.

## Type, hues and artwork

Text is set in Figtree, sentence case, with semibold headlines and tabular
figures; Geist Mono is only for identifiers. Components name the faces through
`fontFamily` in `src/tokens/tokens.ts`; the consuming app loads them with
expo-font (see `apps/portal-mobile/src/lib/fonts.ts`) and falls back to the
system face until they load. `AreaSign`, `AreaPictogram`, `Logo` and `Icon`
draw the shared artwork with react-native-svg (2px strokes, round caps).

## Motion

`src/motion/Motion.tsx` holds the motion system, built on
react-native-reanimated (a peer dependency): `Reveal` (staggered fade-up
entrances), `usePressScale` (press feedback used by `Button`, `Card` and
`OptionCard`), `LiveDot` (the pulsing live signal) and `SwapText` (changed text
cross-fades in). `Skeleton` shimmers and `StepProgress` fills its current step.
All of it follows `useMotion()`: the OS Reduce Motion setting, or a
`<MotionProvider animate={false}>` override (a story can set
`parameters.animate: false`). With motion off everything renders at rest.

Design-system text follows the OS text size. To review a layout at large text
sizes without changing device settings, wrap it in
`<FontScaleProvider scale={2}>`, or set `parameters.fontScale` on a story.

There is no native dark theme yet: the app is light only
(`userInterfaceStyle: "light"`).
