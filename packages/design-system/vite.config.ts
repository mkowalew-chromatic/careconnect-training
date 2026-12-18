import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { fileURLToPath } from 'node:url';
import pkg from './package.json' with { type: 'json' };

const externalDeps = Object.keys(pkg.dependencies ?? {});

export default defineConfig({
  publicDir: false,
  define: {
    __DESIGN_SYSTEM_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [react(), dts({ include: ['src'], exclude: ['src/**/*.stories.tsx'], rollupTypes: false })],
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
    },
  },
});
