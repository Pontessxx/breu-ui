import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxOverviewPage } from './CheckboxOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Checkbox/Overview',
  component: CheckboxOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/checkbox' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
