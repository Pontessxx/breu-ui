import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Build do pacote @pontessx/breu: um módulo ES (index.js) e um CSS com os estilos de todos os componentes.
// React, react-router-dom e lucide-react ficam de fora: o app que instala o pacote já os tem.
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: { scss: { loadPaths: ['src/styles'] } },
  },
  build: {
    outDir: 'dist-library',
    emptyOutDir: true,
    copyPublicDir: false,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: [/^(react|react-dom|react-router-dom|lucide-react)(\/.*)?$/],
    },
  },
})
