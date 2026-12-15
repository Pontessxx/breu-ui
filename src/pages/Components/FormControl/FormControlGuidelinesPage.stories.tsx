import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormControlGuidelinesPage } from './FormControlGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/FormControl/Guidelines',
  component: FormControlGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/formcontrol/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof FormControlGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
