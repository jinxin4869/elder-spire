import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/gsap')) {
            return 'vendor-gsap';
          }
          if (id.includes('node_modules/tone')) {
            return 'vendor-tone';
          }
          if (id.includes('/src/i18n/ja.js')) {
            return 'i18n-ja';
          }
          if (id.includes('/src/i18n/en.js')) {
            return 'i18n-en';
          }
          if (id.includes('/src/data/sprites')) {
            return 'game-sprites';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.test.{js,jsx}'],
    testTimeout: 15000,
  },
});
