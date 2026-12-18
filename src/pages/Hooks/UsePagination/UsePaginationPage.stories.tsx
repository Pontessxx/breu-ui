import type { Meta, StoryObj } from '@storybook/react-vite'
import { UsePaginationPage } from './UsePaginationPage.tsx'

const meta = {
  title: 'Pages/Hooks/usePagination',
  component: UsePaginationPage,
  parameters: { layout: 'fullscreen', route: '/hooks/usePagination' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UsePaginationPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
