import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  base: './', // Use relative paths so build works when deployed to subpaths (e.g. GitHub Pages)
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.join(__dirname, 'src')],
        additionalData: `@use "styles/mixins" as *;`,
      },
    },
  },
  server: {
    port: 3000,
  },
})
