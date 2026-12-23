import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // Além do `VITE_` de sempre, o código do site enxerga `STORYBOOKURL` (o endereço do Storybook publicado).
  envPrefix: ['VITE_', 'STORYBOOKURL'],
  css: {
    // permite `@use 'breu'` em qualquer .scss
    preprocessorOptions: { scss: { loadPaths: ['src/styles'] } },
  },
})
