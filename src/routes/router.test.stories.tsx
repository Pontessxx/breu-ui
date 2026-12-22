import type { Meta, StoryObj } from '@storybook/react-vite'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { expect, waitFor } from 'storybook/test'
import { a11yExceptions, repeatedLandmarks } from '../stories/a11y.ts'
import { router } from './router.tsx'

const meta = {
  title: 'Tests/Routes',
  parameters: { a11y: a11yExceptions(repeatedLandmarks), layout: 'fullscreen', ownRouter: true },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

// As rotas de verdade, num router de memória: o endereço antigo tem de chegar na página nova.
const open = (path: string) => {
  const memory = createMemoryRouter(router.routes, { initialEntries: [path] })
  const story: Story = {
    render: () => <RouterProvider router={memory} />,
    play: async ({ canvasElement }) => {
      await waitFor(() => expect(canvasElement.querySelector('h1')).toHaveTextContent('UnderlineTabs'), { timeout: 10000 })
      await expect(memory.state.location.pathname).toBe(path.replace(/underline(nav|panels)/, 'underlinetabs'))
      // Troca o endereço no histórico, em vez de empilhar: o botão de voltar não cai no endereço antigo.
      await expect(memory.state.historyAction).toBe('REPLACE')
    },
  }
  return story
}

/** UnderlineNav and UnderlinePanels became UnderlineTabs: the old addresses lead to the new page. */
export const OldUnderlineNavOverviewRedirects = open('/components/underlinenav')
export const OldUnderlineNavGuidelinesRedirects = open('/components/underlinenav/guidelines')
export const OldUnderlinePanelsOverviewRedirects = open('/components/underlinepanels')
export const OldUnderlinePanelsAccessibilityRedirects = open('/components/underlinepanels/accessibility')
