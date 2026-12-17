import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// Two entry points: the main site, and the standalone 1920x1080 promo-video
// export page (recorded via screen capture, not linked to from the site).
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        promo: fileURLToPath(new URL('./promo.html', import.meta.url)),
      },
    },
  },
})
