import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlockGuidelinesPage } from './CodeBlockGuidelinesPage.tsx'

const meta = {
  title: 'Pages/Components/CodeBlock/Guidelines',
  component: CodeBlockGuidelinesPage,
  parameters: { layout: 'fullscreen', route: '/components/codeblock/guidelines' },
  decorators: [(Story) => <div style={{ padding: '1.75rem' }}><Story /></div>],
} satisfies Meta<typeof CodeBlockGuidelinesPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
