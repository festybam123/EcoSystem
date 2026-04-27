import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Simple SPA fallback middleware
function spaFallback() {
  return (req, res, next) => {
    const url = req.url.split('?')[0]
    
    // Skip rewriting for:
    // - The root path
    // - API routes
    // - Static asset files (containing a file extension after last /)
    if (url === '/' || 
        url.startsWith('/api') ||
        (url.includes('/') && url.split('/').pop().includes('.'))) {
      return next()
    }
    
    // Rewrite all other routes to index.html
    req.url = '/'
    next()
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    // Production preview server setup for SPA routing
    middlewareMode: true,
    setup: (server) => {
      server.middlewares.use(spaFallback())
    }
  },
  // For production builds, ensure base is set correctly
  base: '/'
})
