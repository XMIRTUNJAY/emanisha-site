import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite configuration for Daily Common Cents embedded at /daily-common-cents/
export default defineConfig({
  base: '/daily-common-cents/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    outDir: '../../public/daily-common-cents',
    emptyOutDir: true,
  },
  server: {
    port: 5174,
  },
})
