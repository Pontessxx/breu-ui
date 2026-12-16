import type { Meta, StoryObj } from '@storybook/react-vite'
import { TooltipGuidelinesPage } from './TooltipGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Tooltip/Guidelines',
  component: TooltipGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/tooltip/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TooltipGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
