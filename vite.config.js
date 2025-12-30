import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // Adjust this base URL if your backend context path is different
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
