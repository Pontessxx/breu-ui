import type { Meta, StoryObj } from '@storybook/react-vite'
import { LabelGroupGuidelinesPage } from './LabelGroupGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/LabelGroup/Guidelines',
  component: LabelGroupGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/labelgroup/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof LabelGroupGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
