import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../atoms/Button/Button.tsx'
import { CodeExample } from './CodeExample.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/CodeExample',
  component: CodeExample,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'code', 'imports', 'name', 'setup', 'children'),
    inCategory('Appearance', 'layout'),
    noControl('imports', 'children'),
  ),
  args: {
    code: `<Button variant="primary">Save job</Button>`,
    imports: ["import { Button } from './components/atoms/Button/Button.tsx'"],
    name: 'SaveJobButton',
    children: <Button variant="primary">Save job</Button>,
  },
} satisfies Meta<typeof CodeExample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SeveralElements: Story = {
  args: {
    name: 'ButtonVariants',
    code: `<Button variant="primary">Save job</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">Skip</Button>
<Button variant="danger">Delete job</Button>
<Button variant="primary" size="sm">Small</Button>
<Button variant="primary" size="lg">Large</Button>
<Button variant="primary" loading loadingAnnouncement="Saving job">Save job</Button>
<Button variant="primary" disabled>Save job</Button>
<Button variant="ghost" leadingVisual={Trash2}>Delete job</Button>`,
    children: (
      <>
        <Button variant="primary">Save job</Button>
        <Button>Cancel</Button>
      </>
    ),
  },
}
