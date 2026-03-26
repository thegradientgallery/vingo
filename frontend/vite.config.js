import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve: {
    alias: {
      // Polyfill Node.js modules for browser compatibility
      util: 'util',
      crypto: 'crypto-browserify',
    },
  },
  define: {
    global: 'globalThis',
    'process.env': {},
  },
});