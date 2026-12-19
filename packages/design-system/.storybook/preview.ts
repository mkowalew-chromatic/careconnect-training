import type { Preview } from '@storybook/react-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

// Design tokens + reset. global.css @imports tokens.css, so this single import
// gives every story the same baseline consumers get from the `/styles` export.
import '../src/styles/fonts.css';
import '../src/styles/global.css';
// Only the Foundations story shows the monospace token; the apps do not load this face.
import '@fontsource-variable/jetbrains-mono/wght.css';

const preview: Preview = {
  // The toolbar sets data-theme on <html> for theme-dark.css.
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    viewport: {
      options: {
        mobile: { name: 'Mobile', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        tablet: { name: 'Tablet', styles: { width: '834px', height: '1112px' }, type: 'tablet' },
        desktop: { name: 'Desktop', styles: { width: '1280px', height: '800px' }, type: 'desktop' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // Report axe violations in the Accessibility panel without failing tests.
      test: 'todo',
    },
  },
};

export default preview;
