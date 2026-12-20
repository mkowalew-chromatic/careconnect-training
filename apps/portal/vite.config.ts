import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, path.resolve(__dirname, '../..'), '');
  const base = env.VITE_PORTAL_BASE || '/';

  return {
    base,
    // The root .env holds the environment values for both web apps (see .env.example).
    envDir: path.resolve(__dirname, '../..'),
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      strictPort: true,
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem,key,db,db-*,sqlite,sqlite3}', '**/.git/**', '**/data/**', '**/backups/**'],
      },
      port: 4001,
      proxy: {
        '/api': { target: `http://127.0.0.1:${env.PORT || 5500}`, changeOrigin: true },
      },
    },
  };
});
