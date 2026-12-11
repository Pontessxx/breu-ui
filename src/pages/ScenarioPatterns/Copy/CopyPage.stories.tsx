import type { Meta, StoryObj } from '@storybook/react-vite'
import { CopyPage } from './CopyPage.tsx'

const meta = {
  title: 'Pages/Scenario Patterns/Copy',
  component: CopyPage,
  parameters: { layout: 'fullscreen', route: '/scenario-patterns/copy' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CopyPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
