import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import serviceWorker from './vite/serviceWorker.js';

export default defineConfig({
  plugins: [react(), svgr(), serviceWorker()],
  build: {
    // Keep CRA's output folder so existing deploy scripts keep working
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
