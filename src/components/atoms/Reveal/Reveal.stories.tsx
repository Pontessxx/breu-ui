import type { Meta, StoryObj } from '@storybook/react-vite'
import { Reveal } from './Reveal.tsx'

const meta = {
  title: 'Atoms/Reveal',
  component: Reveal,
  tags: ['autodocs'],
} satisfies Meta<typeof Reveal>

export default meta
type Story = StoryObj<typeof meta>

/** Scroll down: each box fades in and rises, one after the other. With `replay` it plays again each time it comes back into view. */
export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Reveal key={index} index={index} replay style={{ padding: '2rem', border: '1px solid currentColor', borderRadius: '0.5rem' }}>
          Item {index + 1}
        </Reveal>
      ))}
    </div>
  ),
}
