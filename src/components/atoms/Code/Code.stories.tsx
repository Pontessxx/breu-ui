import type { Meta, StoryObj } from '@storybook/react-vite'
import { Code } from './Code.tsx'

const meta = { title: 'Atoms/Code', component: Code, tags: ['autodocs'], args: { children: '--color-bg-hover' } } satisfies Meta<typeof Code>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
