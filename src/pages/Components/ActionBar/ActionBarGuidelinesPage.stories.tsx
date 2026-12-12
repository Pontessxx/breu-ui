import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionBarGuidelinesPage } from './ActionBarGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/ActionBar/Guidelines',
  component: ActionBarGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/actionbar/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ActionBarGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
