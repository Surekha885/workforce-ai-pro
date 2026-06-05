import { defineConfig } from 'vite'

// Proxy API requests to backend to avoid CORS during development
export default defineConfig({
  server: {
    proxy: {
      '/auth': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/employees': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/departments': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/attendance': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/leaves': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/payroll': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/notifications': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/chat': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/documents': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/dashboard': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/risk-monitor': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/predictions': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/forecasting': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/datasets': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/analytics': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/interventions': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/alerts': { target: 'http://127.0.0.1:8000', changeOrigin: true },
      '/monitoring': { target: 'http://127.0.0.1:8000', changeOrigin: true },
    }
  }
})
