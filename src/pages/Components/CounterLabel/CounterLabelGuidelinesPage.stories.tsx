import type { Meta, StoryObj } from '@storybook/react-vite'
import { CounterLabelGuidelinesPage } from './CounterLabelGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/CounterLabel/Guidelines',
  component: CounterLabelGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/counterlabel/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CounterLabelGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
