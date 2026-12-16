import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGroupGuidelinesPage } from './CheckboxGroupGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/CheckboxGroup/Guidelines',
  component: CheckboxGroupGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/checkboxgroup/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxGroupGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
