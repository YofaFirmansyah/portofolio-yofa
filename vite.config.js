import { defineConfig } from 'vite'

export default defineConfig({
  // Base path set to relative for easy deployment on GitHub Pages sub-paths
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    port: 5173,
    open: true
  }
})
