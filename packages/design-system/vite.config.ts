import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { fileURLToPath } from 'node:url';
import pkg from './package.json' with { type: 'json' };

const externalDeps = Object.keys(pkg.dependencies ?? {});
const CSS_FILE = 'careconnect-design-system.css';

/**
 * Prepends the web-font @imports to the built stylesheet instead of letting the library build
 * inline every woff2 as base64. Consumers' bundlers resolve the imports and emit the fonts as
 * separate files.
 */
function externalFontImports(): Plugin {
  const fontImports = readFileSync(fileURLToPath(new URL('./src/styles/fonts.css', import.meta.url)), 'utf8')
    .split('\n')
    .filter((line) => line.startsWith('@import'))
    .join('\n');
  return {
    name: 'careconnect-external-font-imports',
    apply: 'build',
    writeBundle(options) {
      const file = join(options.dir ?? 'dist', CSS_FILE);
      // Storybook reuses this config but emits no library stylesheet.
      if (!existsSync(file)) return;
      const css = readFileSync(file, 'utf8');
      if (!css.startsWith(fontImports)) writeFileSync(file, `${fontImports}\n${css}`);
    },
  };
}

export default defineConfig({
  publicDir: false,
  define: {
    __DESIGN_SYSTEM_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [
    react(),
    dts({ include: ['src'], exclude: ['src/**/*.stories.tsx'], rollupTypes: false }),
    externalFontImports(),
  ],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.js',
      // Pinned: Vite otherwise derives the stylesheet name from the package
      // name, so renaming the package would silently move the `./styles`
      // export target out from under every consumer.
      cssFileName: 'careconnect-design-system',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', ...externalDeps.map((dep) => new RegExp(`^${dep}($|/)`))],
      output: {
        // One file per source module, so apps can tree-shake and code-split the library: chart
        // components (and recharts/echarts with them) only load on the routes that render charts.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
