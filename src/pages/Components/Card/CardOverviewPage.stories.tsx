import type { Meta, StoryObj } from '@storybook/react-vite'
import { a11yExceptions, disabledSamples } from '../../../stories/a11y.ts'
import { CardOverviewPage } from './CardOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/Card/Overview',
  component: CardOverviewPage,
  parameters: { a11y: a11yExceptions(disabledSamples), layout: 'fullscreen', route: '/components/card' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CardOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
