import type { Meta, StoryObj } from '@storybook/react-vite'
import { CreatePage } from './CreatePage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Create',
  component: CreatePage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/create' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CreatePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
