import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'https://crop-tracker-8ls0.onrender.com',
        changeOrigin: true,
      }
    }
  }
})