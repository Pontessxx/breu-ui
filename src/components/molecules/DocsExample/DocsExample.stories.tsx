import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsExample } from './DocsExample.tsx'

const meta = { title: 'Molecules/DocsExample', component: DocsExample } satisfies Meta<typeof DocsExample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'An example goes here.' } }
