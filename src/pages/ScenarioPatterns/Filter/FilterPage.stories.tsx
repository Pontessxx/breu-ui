import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilterPage } from './FilterPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Filter',
  component: FilterPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/filter' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof FilterPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
