import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { Moodboard } from './Moodboard.tsx'

const meta = {
  title: 'Tests/Moodboard',
  component: Moodboard,
  tags: ['!autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: '67.5rem', margin: '0 auto' }}><Story /></div>],
} satisfies Meta<typeof Moodboard>

export default meta
type Story = StoryObj<typeof meta>

export const TheMosaicHasSixPhotosAndFiveLegends: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { name: 'DS elements' })
    // Abaixo da dobra o título nasce escondido e aparece quando a tela chega nele.
    heading.scrollIntoView({ block: 'center' })
    await waitFor(() => expect(heading).toBeVisible())
    await expect(canvasElement.querySelectorAll('.moodboard__tile')).toHaveLength(6)
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5)
    // Decorativas: o texto ao lado já diz o que são.
    for (const image of canvasElement.querySelectorAll('img')) await expect(image).toHaveAttribute('alt', '')
  },
}

export const TheMosaicKeepsTheDrawnProportions: Story = {
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.moodboard__grid') as HTMLElement
    const box = (name: string) => (canvasElement.querySelector(`.moodboard__tile--${name}`) as HTMLElement).getBoundingClientRect()
    // O pôster à direita é a peça mais alta e ocupa a altura toda.
    await expect(box('f').height).toBeGreaterThan(box('a').height * 1.8)
    await expect(Math.abs(box('f').height - grid.getBoundingClientRect().height)).toBeLessThan(2)
    // A faixa de baixo atravessa a coluna da esquerda e a do meio.
    await expect(box('e').width).toBeGreaterThan(box('d').width * 1.5)
  },
}
