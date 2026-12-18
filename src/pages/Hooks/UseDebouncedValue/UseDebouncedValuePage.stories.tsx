import type { Meta, StoryObj } from '@storybook/react-vite'
import { UseDebouncedValuePage } from './UseDebouncedValuePage.tsx'

const meta = {
  title: 'Pages/Hooks/useDebouncedValue',
  component: UseDebouncedValuePage,
  parameters: { layout: 'fullscreen', route: '/hooks/useDebouncedValue' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof UseDebouncedValuePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
