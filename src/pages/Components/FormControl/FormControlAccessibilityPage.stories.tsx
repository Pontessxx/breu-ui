import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormControlAccessibilityPage } from './FormControlAccessibilityPage.tsx'

const meta = {
  title: 'Pages/Components/FormControl/Accessibility',
  component: FormControlAccessibilityPage,
  parameters: { layout: 'fullscreen', route: '/components/formcontrol/accessibility' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof FormControlAccessibilityPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
