import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { defineVitestConfig } from 'vitest/config';
import path from 'path';

export default defineVitestConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../../packages/shared'),
      '@design-tokens': path.resolve(__dirname, '../../packages/design-tokens'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  server: {
    port: 5173,
    open: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
});