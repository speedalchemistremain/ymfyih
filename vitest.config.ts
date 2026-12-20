// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'terminal/src'),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/terminal/**/*.test.ts'],
    passWithNoTests: true,
  },
});
