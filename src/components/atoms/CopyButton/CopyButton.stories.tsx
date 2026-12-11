import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyButton } from './CopyButton.tsx'

const meta = { title: 'Atoms/CopyButton', component: CopyButton, tags: ['autodocs'], args: { value: '--color-bg' } } satisfies Meta<typeof CopyButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
