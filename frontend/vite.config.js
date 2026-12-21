import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: { input: { home: 'index.html', programs: 'programs/index.html' } },
  },
  plugins: [react(),tailwindcss()],
})
