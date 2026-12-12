import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGuidelinesPage } from './CheckboxGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/Checkbox/Guidelines',
  component: CheckboxGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/checkbox/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
