import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Code } from '../../atoms/Code/Code.tsx'
import { DocsTable } from './DocsTable.tsx'

const code = (text: string) => <Code size="md">{text}</Code>

const meta = {
  title: 'Tests/DocsTable',
  component: DocsTable,
  args: {
    columns: ['Word', 'Meaning', 'Example'],
    rows: [
      ['hover', 'The pointer is over it', code('--color-bg-hover')],
      ['subtle', 'A soft tint, for backgrounds', code('--color-accent-subtle')],
    ],
  },
} satisfies Meta<typeof DocsTable>

export default meta
type Story = StoryObj<typeof meta>

/** The lines a piece of code takes up. More than one means it was broken. */
const lines = (element: Element) => element.getClientRects().length

/** In a narrow space each row becomes a card, and a token still fits on one line: it is never cut at a hyphen. */
export const CodeStaysWholeInACard: Story = {
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const codes = [...canvasElement.querySelectorAll('td code')]
    await expect(codes).toHaveLength(2)
    await waitFor(() => codes.forEach((item) => expect(lines(item)).toBe(1)))
    const frame = canvasElement.querySelector<HTMLElement>('.docs-table')!
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1)
  },
}

/** In the card, the cell with code takes the whole row, not half of it. */
export const CellWithCodeTakesTheWholeCardRow: Story = {
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('tbody tr')!
    const [name, meaning, example] = [...row.querySelectorAll<HTMLElement>('td')]
    await expect(example.getBoundingClientRect().width).toBeGreaterThan(meaning.getBoundingClientRect().width * 1.5)
    await expect(example.getBoundingClientRect().top).toBeGreaterThan(meaning.getBoundingClientRect().bottom - 1)
    await expect(name).toBeVisible()
  },
}

/** A snippet that is too long even for the whole row may break, at its spaces, so the page never scrolls sideways. */
export const LongCodeStillFitsTheCard: Story = {
  args: { rows: [['value', 'A long type', code('RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[]')]] },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector<HTMLElement>('.docs-table')!
    await waitFor(() => expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1))
  },
}

/** With room, the table stays a table and the code is whole on its line. */
export const CodeStaysWholeInATable: Story = {
  decorators: [(Story) => <div style={{ width: '48rem' }}><Story /></div>],
  play: async ({ canvasElement }) => {
    await waitFor(() => canvasElement.querySelectorAll('td code').forEach((item) => expect(lines(item)).toBe(1)))
  },
}
