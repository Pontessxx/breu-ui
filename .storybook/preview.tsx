import { withThemeByDataAttribute } from '@storybook/addon-themes'
import type { Preview, ReactRenderer } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { configure } from 'storybook/test'
import { ThemedDocsContainer } from './ThemedDocsContainer.tsx'
import '../src/styles/tokens/tokens.css'
import '../src/styles/main.scss'
import './docs.scss'

// Os testes rodam em várias páginas ao mesmo tempo, e o navegador atrasa os quadros das que não estão à frente:
// o ResizeObserver, que mede o que cabe, só responde no quadro seguinte. O padrão (1 s) é curto para isso.
configure({ asyncUtilTimeout: 5000 })

/** As larguras de tela do Breu: um celular e os breakpoints de `tokens.css` (--breakpoint-*). */
const viewports = {
  phone: { name: 'Phone', styles: { width: '24.375rem', height: '52.75rem' }, type: 'mobile' },
  sm: { name: 'sm: large phone', styles: { width: '40rem', height: '56rem' }, type: 'mobile' },
  md: { name: 'md: tablet', styles: { width: '48rem', height: '64rem' }, type: 'tablet' },
  lg: { name: 'lg: laptop', styles: { width: '64rem', height: '48rem' }, type: 'desktop' },
  xl: { name: 'xl: wide screen', styles: { width: '90rem', height: '56.25rem' }, type: 'desktop' },
} as const

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'dark',
      attributeName: 'data-theme',
    }),
    // Links e NavLinks precisam de um router. Use `parameters.route` para escolher a rota atual.
    // Quem precisa de um router de dados (ScrollRestoration, useMatches) traz o próprio, com `parameters.ownRouter`.
    (Story, context) =>
      context.parameters.ownRouter ? (
        <Story />
      ) : (
        <MemoryRouter initialEntries={[context.parameters.route ?? '/']}>
          <Story />
        </MemoryRouter>
      ),
  ],
  // O `ref` aparece como "Set object" em todo componente e não se edita num painel: some da tabela de props.
  argTypes: { ref: { table: { disable: true } } },
  // Os testes rodam no tema escuro. Com `npm run test:light`, no claro.
  ...(import.meta.env.MODE === 'light' && { initialGlobals: { theme: 'light' } }),
  parameters: {
    // Um problema de acessibilidade derruba o `npm test`.
    a11y: { test: 'error' },
    viewport: { options: viewports },
    docs: { container: ThemedDocsContainer },
  },
}

export default preview
