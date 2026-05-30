import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

// Vitest runs only the PURE calculation/util layer (no React Native imports),
// so a plain node environment is enough and fast.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
