import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlockOverviewPage } from './CodeBlockOverviewPage.tsx'

const meta = {
  title: 'Pages/Components/CodeBlock/Overview',
  component: CodeBlockOverviewPage,
  parameters: { layout: 'fullscreen', route: '/components/codeblock' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeBlockOverviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
