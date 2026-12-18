import type { Meta, StoryObj } from '@storybook/react-vite'
import { HooksPage } from './HooksPage.tsx'

const meta = {
  title: 'Pages/Hooks/Overview',
  component: HooksPage,
  parameters: { layout: 'fullscreen', route: '/hooks' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof HooksPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
