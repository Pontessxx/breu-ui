import type { Meta, StoryObj } from '@storybook/react-vite'
import { EditPage } from './EditPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Edit',
  component: EditPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/edit' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof EditPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
