import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchPage } from './SearchPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Search',
  component: SearchPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/search' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SearchPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
