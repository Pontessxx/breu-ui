import type { Meta, StoryObj } from '@storybook/react-vite'
import { TokenAnatomy } from './TokenAnatomy.tsx'

const meta = { title: 'Molecules/TokenAnatomy', component: TokenAnatomy, tags: ['autodocs'] } satisfies Meta<typeof TokenAnatomy>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    parts: [
      { text: 'color', label: 'Category' },
      { text: 'bg', label: 'Role' },
      { text: 'hover', label: 'Variant' },
    ],
  },
}
