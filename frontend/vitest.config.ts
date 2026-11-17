import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@plugins': path.resolve(import.meta.dirname, '../plugins'),
      '@standalone_plugins': path.resolve(import.meta.dirname, '../standalone_plugins'),
      '@docs': path.resolve(import.meta.dirname, '../docs'),
      react: path.resolve(import.meta.dirname, './node_modules/react'),
      'react-dom': path.resolve(import.meta.dirname, './node_modules/react-dom'),
      'lucide-react': path.resolve(import.meta.dirname, './node_modules/lucide-react'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
  server: {
    fs: {
      allow: ['..'],
    },
  },
});
