import type { Meta, StoryObj } from '@storybook/react-vite'
import { TypographyUsagePage } from './TypographyUsagePage.tsx'

const meta = {
  title: 'Pages/Foundations/Typography',
  component: TypographyUsagePage,
  parameters: { layout: 'fullscreen', route: '/foundations/typography' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof TypographyUsagePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
