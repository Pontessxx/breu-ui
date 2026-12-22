import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Textarea } from './Textarea.tsx'

const meta = { title: 'Tests/Textarea' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const note =
  'Rent, groceries and the electricity bill were paid this month. The car insurance renews in March, and the savings goal for the trip is almost there.'

/** With `autoSize`, the height follows the width too: narrower, it grows with no scrollbar; wider, it shrinks back. */
export const AutoSizeFollowsTheWidth: Story = {
  render: () => (
    <div data-box style={{ width: '40rem' }}>
      <Textarea aria-label="Note" autoSize rows={1} defaultValue={note} />
    </div>
  ),
  play: async ({ canvasElement, canvas }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    const field = canvas.getByRole('textbox', { name: 'Note' })
    await waitFor(() => expect(field.scrollHeight).toBeLessThanOrEqual(field.clientHeight + 1))
    const wide = field.offsetHeight
    box.style.width = '12rem'
    // Mais estreita, a caixa cresce até caber o texto todo, sem rolagem.
    await waitFor(() => expect(field.offsetHeight).toBeGreaterThan(wide))
    await waitFor(() => expect(field.scrollHeight).toBeLessThanOrEqual(field.clientHeight + 1))
    box.style.width = '40rem'
    // Larga de novo, volta à altura de antes.
    await waitFor(() => expect(field.offsetHeight).toBe(wide))
  },
}
