import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE нужен для GitHub Pages (например /semipalatinsk-eco/). Для Vercel и Netlify оставьте по умолчанию.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500 },
});
