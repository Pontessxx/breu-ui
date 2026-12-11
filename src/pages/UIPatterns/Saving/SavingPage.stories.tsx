import type { Meta, StoryObj } from '@storybook/react-vite'
import { SavingPage } from './SavingPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Saving',
  component: SavingPage,
  parameters: { layout: 'fullscreen', route: '/patterns/saving' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof SavingPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
