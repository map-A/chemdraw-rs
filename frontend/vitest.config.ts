import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@plugins': path.resolve(import.meta.dirname, '../plugins'),
      '@standalone_plugins': path.resolve(import.meta.dirname, '../standalone_plugins'),
      '@docs': path.resolve(import.meta.dirname, '../docs'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
