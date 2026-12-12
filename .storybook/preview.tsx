import { withThemeByDataAttribute } from '@storybook/addon-themes'
import type { Preview, ReactRenderer } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { ThemedDocsContainer } from './ThemedDocsContainer.tsx'
import '../src/styles/tokens/tokens.css'
import '../src/styles/main.scss'

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: { claro: 'light', escuro: 'dark' },
      defaultTheme: 'escuro',
      attributeName: 'data-theme',
    }),
    // Links e NavLinks precisam de um router. Use `parameters.route` para escolher a rota atual.
    (Story, context) => (
      <MemoryRouter initialEntries={[context.parameters.route ?? '/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    docs: { container: ThemedDocsContainer },
    options: {
      storySort: { order: ['Foundations', 'Atoms', 'Molecules', 'Organisms', 'Templates', 'Pages'] },
    },
  },
}

export default preview
