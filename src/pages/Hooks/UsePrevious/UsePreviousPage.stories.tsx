import type { Meta, StoryObj } from '@storybook/react-vite'
import { UsePreviousPage } from './UsePreviousPage.tsx'

const meta = {
  title: 'Pages/Hooks/usePrevious',
  component: UsePreviousPage,
  parameters: { layout: 'fullscreen', route: '/hooks/usePrevious' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UsePreviousPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
