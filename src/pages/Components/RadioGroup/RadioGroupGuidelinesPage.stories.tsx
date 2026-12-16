import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroupGuidelinesPage } from './RadioGroupGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/RadioGroup/Guidelines',
  component: RadioGroupGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/radiogroup/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioGroupGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
