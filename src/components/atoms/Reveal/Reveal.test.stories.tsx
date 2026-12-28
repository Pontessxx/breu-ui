import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { Reveal } from './Reveal.tsx'

const meta = {
  title: 'Tests/Reveal',
  component: Reveal,
  tags: ['!autodocs'],
} satisfies Meta<typeof Reveal>

export default meta
type Story = StoryObj<typeof meta>

export const ItAppearsOnlyWhenItScrollsIntoView: Story = {
  render: () => (
    <div>
      <div style={{ height: '300vh' }} />
      <Reveal data-testid="far">Far away</Reveal>
      <div style={{ height: '50vh' }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const far = within(canvasElement).getByTestId('far')
    await expect(far).toHaveClass('reveal--hidden')
    far.scrollIntoView({ block: 'center' })
    await waitFor(() => expect(far).not.toHaveClass('reveal--hidden'))
  },
}

export const ItWaitsLongerTheLaterItIsInTheSequence: Story = {
  render: () => (
    <div>
      <Reveal data-testid="first" index={0}>One</Reveal>
      <Reveal data-testid="third" index={2}>Three</Reveal>
      <Reveal data-testid="last" index={99}>Many</Reveal>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const delay = (id: string) => getComputedStyle(canvas.getByTestId(id)).getPropertyValue('--reveal-delay')
    await expect(delay('first')).toBe('0ms')
    await expect(delay('third')).toBe('160ms')
    // O teto: o centésimo não espera mais que o sexto passo.
    await expect(delay('last')).toBe('480ms')
  },
}

export const ItSplicesIntoAListAndKeepsTheContent: Story = {
  render: () => (
    <ul>
      <Reveal as="li">Only item</Reveal>
    </ul>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('listitem')).toHaveTextContent('Only item')
  },
}

export const WithReplayItPlaysAgainAfterLeavingTheScreen: Story = {
  render: () => (
    <div>
      <Reveal data-testid="item" replay>Item</Reveal>
      <div style={{ height: '300vh' }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const item = within(canvasElement).getByTestId('item')
    await waitFor(() => expect(item).not.toHaveClass('reveal--hidden'))
    // Rola para longe, até o item sair por completo, e ele se esconde de novo.
    window.scrollTo({ top: document.documentElement.scrollHeight })
    await waitFor(() => expect(item).toHaveClass('reveal--hidden'))
    // Ao voltar, aparece outra vez.
    window.scrollTo({ top: 0 })
    await waitFor(() => expect(item).not.toHaveClass('reveal--hidden'))
  },
}

export const WithoutReplayItStaysShown: Story = {
  render: () => (
    <div>
      <Reveal data-testid="item">Item</Reveal>
      <div style={{ height: '300vh' }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const item = within(canvasElement).getByTestId('item')
    await waitFor(() => expect(item).not.toHaveClass('reveal--hidden'))
    window.scrollTo({ top: document.documentElement.scrollHeight })
    await new Promise((resolve) => setTimeout(resolve, 400))
    await expect(item).not.toHaveClass('reveal--hidden')
    window.scrollTo({ top: 0 })
  },
}
