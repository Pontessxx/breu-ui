import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBarGuidelinesPage } from './ProgressBarGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ProgressBar/Guidelines',
  component: ProgressBarGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/progressbar/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ProgressBarGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
