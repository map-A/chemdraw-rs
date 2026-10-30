import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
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
  server: {
    port: 1420,
    strictPort: true,
    fs: {
      allow: ['..'],
    },
  },
  clearScreen: false,
});
