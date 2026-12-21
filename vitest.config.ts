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
    // Só o código que se escreve para usar: as páginas de documentação, as stories e o `.storybook` ficam de fora,
    // porque só de desenhá-los a conta sobe sem que nada seja testado.
    coverage: {
      provider: 'v8',
      include: ['src/components/**', 'src/hooks/**', 'src/utils/**'],
      exclude: ['**/*.stories.*', '**/*.scss', '**/*.d.ts'],
      reporter: ['text-summary', 'html'],
      // Abaixo disto, `npm test -- --coverage` falha. Sem `--coverage` nada é medido.
      thresholds: { statements: 90, branches: 85, functions: 90, lines: 90 },
    },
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
