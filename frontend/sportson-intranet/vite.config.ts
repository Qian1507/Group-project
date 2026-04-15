import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../../backend/Sportson_Intranet/Sportson_Intranet/wwwroot',
    emptyOutDir: true
  }
})