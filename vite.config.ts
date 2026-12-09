import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('animejs')) return 'anime';
          if (id.includes('react-dom') || id.includes('react-router')) return 'react-vendor';
          if (id.includes('@mui') || id.includes('@emotion')) return 'mui';
        },
      },
    },
  },
});
