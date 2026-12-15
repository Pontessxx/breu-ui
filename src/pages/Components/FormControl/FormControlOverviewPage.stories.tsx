import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormControlOverviewPage } from './FormControlOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/FormControl/Overview',
  component: FormControlOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/formcontrol' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof FormControlOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
