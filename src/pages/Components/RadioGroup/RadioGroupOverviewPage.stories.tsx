import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroupOverviewPage } from './RadioGroupOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/RadioGroup/Overview',
  component: RadioGroupOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/radiogroup' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof RadioGroupOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
