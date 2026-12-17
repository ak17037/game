import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { port: 5183, strictPort: true, host: '127.0.0.1' },
  build: { target: 'es2020', chunkSizeWarningLimit: 1200 },
});
