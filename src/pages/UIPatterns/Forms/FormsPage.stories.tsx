import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormsPage } from './FormsPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Forms',
  component: FormsPage,
  parameters: { layout: 'fullscreen', route: '/patterns/forms' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof FormsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
