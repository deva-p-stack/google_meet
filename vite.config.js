import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/google_meet/',   
  plugins: [
    tailwindcss(),
  ],
})
