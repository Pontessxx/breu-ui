import type { Meta, StoryObj } from '@storybook/react-vite'
import { Eye, FileCode, Users } from 'lucide-react'
import { useState } from 'react'
import { SegmentedControl } from './SegmentedControl.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'fullWidth'),
    inCategory('Behavior', 'onChange'),
    inCategory('Accessibility', 'aria-label'),
    noControl('onChange', 'children'),
  ),
  args: { 'aria-label': 'File view', children: null },
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: [
      <SegmentedControl.Button key="preview" defaultSelected>Preview</SegmentedControl.Button>,
      <SegmentedControl.Button key="raw">Raw</SegmentedControl.Button>,
      <SegmentedControl.Button key="blame">Blame</SegmentedControl.Button>,
    ],
  },
}

function ControlledExample() {
  const views = ['Preview', 'Raw', 'Blame']
  const [index, setIndex] = useState(0)
  return (
    <SegmentedControl aria-label="File view" onChange={setIndex}>
      {views.map((name, position) => (
        <SegmentedControl.Button key={name} selected={index === position}>
          {name}
        </SegmentedControl.Button>
      ))}
    </SegmentedControl>
  )
}

export const Controlled: Story = { render: () => <ControlledExample /> }

export const WithLeadingVisuals: Story = {
  args: {
    children: [
      <SegmentedControl.Button key="preview" leadingVisual={Eye} defaultSelected>Preview</SegmentedControl.Button>,
      <SegmentedControl.Button key="raw" leadingVisual={FileCode}>Raw</SegmentedControl.Button>,
      <SegmentedControl.Button key="blame" leadingVisual={Users}>Blame</SegmentedControl.Button>,
    ],
  },
}

export const IconOnly: Story = {
  args: {
    children: [
      <SegmentedControl.IconButton key="preview" icon={Eye} aria-label="Preview" defaultSelected />,
      <SegmentedControl.IconButton key="raw" icon={FileCode} aria-label="Raw" />,
      <SegmentedControl.IconButton key="blame" icon={Users} aria-label="Blame" />,
    ],
  },
}

export const WithCount: Story = {
  args: {
    children: [
      <SegmentedControl.Button key="open" count={12} defaultSelected>Open</SegmentedControl.Button>,
      <SegmentedControl.Button key="closed" count={48}>Closed</SegmentedControl.Button>,
    ],
  },
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: [
      <SegmentedControl.Button key="preview" defaultSelected>Preview</SegmentedControl.Button>,
      <SegmentedControl.Button key="raw">Raw</SegmentedControl.Button>,
    ],
  },
  decorators: [(Story) => <div style={{ width: '20rem' }}><Story /></div>],
}
