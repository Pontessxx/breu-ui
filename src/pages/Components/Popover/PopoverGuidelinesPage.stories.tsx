import type { Meta, StoryObj } from '@storybook/react-vite'
import { PopoverGuidelinesPage } from './PopoverGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Popover/Guidelines',
  component: PopoverGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/popover/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof PopoverGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
