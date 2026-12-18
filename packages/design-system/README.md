# Web design system

The staff EHR and patient web portal consume this package through
`@careconnect/design-system`. It exports the shared React components and web styles.

```tsx
import { Button } from '@careconnect/design-system';
import '@careconnect/design-system/styles';
```

From the repository root, run `npm run ds:build` after editing the library, or
`npm run dev` to let Nx build the dependencies before starting the apps.
