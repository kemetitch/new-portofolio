import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Pre-bundle together so the dev server never ends up with two React copies.
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-dev-runtime',
      'motion/react',
      'motion/react-m',
    ],
  },
  build: {
    target: 'es2022',
    cssMinify: true,
  },
});
