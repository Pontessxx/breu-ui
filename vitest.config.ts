import path from 'node:path'
import react from '@vitejs/plugin-react'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

// Cada story vira um teste: ela precisa desenhar sem erro, e a função `play`, se houver, precisa passar.
// A configuração é separada da do site para os testes não carregarem o devtools do Vite.
export default defineConfig({
  css: { preprocessorOptions: { scss: { loadPaths: ['src/styles'] } } },
  // Preparada antes de começar: se o Vite a descobre no meio, recarrega a página e derruba os testes em andamento.
  optimizeDeps: { include: ['@storybook/react'] },
  test: {
    projects: [
      {
        extends: true,
        plugins: [react(), storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            // O Chrome instalado na máquina: não é preciso baixar outro navegador.
            provider: playwright({ launchOptions: { channel: 'chrome' } }),
            instances: [{ browser: 'chromium', viewport: { width: 1280, height: 800 } }],
          },
        },
      },
    ],
  },
})
