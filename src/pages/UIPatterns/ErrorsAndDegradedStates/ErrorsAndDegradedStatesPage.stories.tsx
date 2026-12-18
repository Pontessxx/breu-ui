import type { Meta, StoryObj } from '@storybook/react-vite'
import { ErrorsAndDegradedStatesPage } from './ErrorsAndDegradedStatesPage.tsx'

const meta = {
  title: 'Pages/UI Patterns/Errors and degraded states',
  component: ErrorsAndDegradedStatesPage,
  parameters: { layout: 'fullscreen', route: '/patterns/errors-and-degraded-states' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof ErrorsAndDegradedStatesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
