import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Generate CSS sourcemaps
    sourcemap: true,
    // Optimize dependencies
    rollupOptions: {
      // Make sure to externalize deps that shouldn't be bundled
      // into your library
      external: [],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {}
      }
    },
    // Reduce chunk size warnings
    chunkSizeWarningLimit: 1000
  },
  // Server configuration for development
  server: {
    // Port to run the development server on
    port: 3000,
    // Enable gzip compression
    compress: true
  }
})