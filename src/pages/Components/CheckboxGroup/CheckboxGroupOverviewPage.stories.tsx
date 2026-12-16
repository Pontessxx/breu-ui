import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGroupOverviewPage } from './CheckboxGroupOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/CheckboxGroup/Overview',
  component: CheckboxGroupOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/checkboxgroup' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CheckboxGroupOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
