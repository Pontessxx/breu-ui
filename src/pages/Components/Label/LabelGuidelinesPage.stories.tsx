import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelGuidelinesPage } from './LabelGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Label/Guidelines',
  component: LabelGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/label/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
