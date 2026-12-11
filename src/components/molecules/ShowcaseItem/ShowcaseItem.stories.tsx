import type { Meta, StoryObj } from '@storybook/react-vite'
import { ShowcaseItem } from './ShowcaseItem.tsx'

const meta = { title: 'Molecules/ShowcaseItem', component: ShowcaseItem } satisfies Meta<typeof ShowcaseItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { title: 'Text input', children: 'Content' } }
export const Do: Story = { args: { title: 'Do', tone: 'do', caption: 'Stack the controls', children: 'Content' } }
