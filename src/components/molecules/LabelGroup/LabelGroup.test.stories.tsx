import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor, within } from 'storybook/test'
import { Label } from '../../atoms/Label/Label.tsx'
import { LabelGroup } from './LabelGroup.tsx'
import { fitContentBox, flexRowBox, overflowOf, wait } from '../../../stories/overflow.ts'

const meta = {
  title: 'Tests/LabelGroup',
  component: LabelGroup,
  args: { visibleChildCount: 2, children: ['Housing', 'Food', 'Health', 'Travel'].map((name) => <Label key={name}>{name}</Label>) },
} satisfies Meta<typeof LabelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const InlineShowsTheRestInTheList: Story = {
  args: { overflowStyle: 'inline' },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Travel')).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show +2 more' }))
    await expect(canvas.getByText('Travel')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show less' }))
    await expect(canvas.getByText('Travel')).not.toBeVisible()
  },
}

export const OverlayShowsAllOfThem: Story = {
  play: async ({ canvas, userEvent }) => {
    const opened = () => waitFor(() => expect(screen.getByRole('dialog', { name: 'All labels' })).toBeVisible())
    const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    const more = canvas.getByRole('button', { name: 'Show +2 more' })
    await userEvent.click(more)
    await opened()
    await expect(screen.getByRole('dialog')).toHaveTextContent('HousingFoodHealthTravel')
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    await closed()
    await userEvent.click(more)
    await opened()
    await userEvent.keyboard('{Escape}')
    await closed()
  },
}

const many = ['Food', 'Transport', 'Housing', 'Health', 'Leisure', 'Education', 'Travel', 'Savings'].map((name) => (
  <Label key={name}>{name}</Label>
))

// Em `auto`, cabe o que cabe, nada passa da borda e a conta não muda sozinha depois.
const fitsIn = (style: object, change?: (box: HTMLElement) => void): Story => ({
  render: () => (
    <div data-box style={style}>
      <LabelGroup visibleChildCount="auto">{many}</LabelGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    const more = () => within(box).getByRole('button', { name: /^Show \+\d+ more$/ })
    await waitFor(() => expect(more()).toBeVisible())
    change?.(box)
    await waitFor(() => expect(more()).toBeVisible())
    await waitFor(() => expect(overflowOf(box, '.label-group__item').past).toEqual([]))
    const first = overflowOf(box, '.label-group__item')
    // Espera de propósito: a conta não pode mudar sozinha depois de assentar.
    await wait(400)
    const second = overflowOf(box, '.label-group__item')
    await expect(first.past).toEqual([])
    await expect(second.shown).toBe(first.shown)
    // Em 16rem cabem vários rótulos, além do botão.
    await expect(first.shown).toBeGreaterThan(2)
  },
})

/** Inside something that sizes to its content, like a table cell: hiding labels must not shrink the room and hide more. */
export const AutoInFitContentKeepsWhatFits = fitsIn(fitContentBox)
export const AutoInFlexRowKeepsWhatFits = fitsIn(flexRowBox)
/** Labels that get wider without the box changing, as when the font loads, are measured again. */
export const AutoMeasuresAgainWhenLabelsWiden: Story = {
  render: () => (
    <div data-box style={{ width: '40rem' }}>
      <LabelGroup visibleChildCount="auto">{many}</LabelGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    // Em 40rem, todos cabem.
    await waitFor(() => expect(within(box).queryByRole('button', { name: /^Show \+\d+ more$/ })).toBeNull())
    box.querySelectorAll<HTMLElement>('[data-label]').forEach((item) => (item.style.paddingInline = '2rem'))
    await waitFor(() => expect(within(box).getByRole('button', { name: /^Show \+\d+ more$/ })).toBeVisible())
    await waitFor(() => expect(overflowOf(box, '.label-group__item').past).toEqual([]))
  },
}

export const AutoKeepsTheOverlayOpenWhenTheWidthChanges: Story = {
  render: () => (
    <div data-box style={{ width: '20rem' }}>
      <LabelGroup visibleChildCount="auto">{many}</LabelGroup>
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    await userEvent.click(await within(box).findByRole('button', { name: /^Show \+\d+ more$/ }))
    await waitFor(() => expect(screen.getByRole('dialog', { name: 'All labels' })).toBeVisible())
    box.style.width = '18rem'
    // Espera de propósito: o overlay aberto não pode fechar quando a largura muda.
    await wait(400)
    await expect(screen.getByRole('dialog', { name: 'All labels' })).toBeVisible()
    // Ao fechar, a medida que esperou é feita.
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(overflowOf(box, '.label-group__item').past).toEqual([]))
  },
}
