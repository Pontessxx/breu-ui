import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calendar, Layers, Send } from 'lucide-react'
import { UnderlinePanels } from './UnderlinePanels.tsx'
import { ControlledTabs } from '../../../pages/Components/UnderlinePanels/ControlledTabs.tsx'
import controlledSource from '../../../pages/Components/UnderlinePanels/ControlledTabs.tsx?raw'
import { TransactionTabs } from '../../../pages/Components/UnderlinePanels/TransactionTabs.tsx'
import transactionSource from '../../../pages/Components/UnderlinePanels/TransactionTabs.tsx?raw'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'
import { showFile } from '../../../stories/showFile.ts'

const description = `
Tabs that switch the content of the same page. A tab opens by click, or when the arrow keys give it focus.

**How it is filled:** put all the tabs first, then one panel for each tab, in the same order. The first \`Tab\` opens the
first \`Panel\`, and so on. From data, use one \`map\` for the tabs and another for the panels.

**When to use another one**

- \`UnderlineNav\`: the views are pages, each with its own address.
- \`SegmentedControl\`: the same data, shown in another way, like a list or a board.

**What you have to do**

- Name the set with \`aria-label\`.
- Keep the titles short, one or two words.
- Use a counter only for what really is a count of items.
`

const meta = {
  title: 'Molecules/UnderlinePanels',
  component: UnderlinePanels,
  subcomponents: {
    'UnderlinePanels.Tab': UnderlinePanels.Tab,
    'UnderlinePanels.Panel': UnderlinePanels.Panel,
  },
  tags: ['autodocs'],
  parameters: { docs: { description: { component: description } } },
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'selectedIndex', 'defaultSelectedIndex'),
    inCategory('Behavior', 'onSelect'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children', 'onSelect'),
  ),
  args: { 'aria-label': 'Applications', children: null },
  decorators: [(Story) => <div style={{ width: 'min(28rem, 100%)' }}><Story /></div>],
} satisfies Meta<typeof UnderlinePanels>

export default meta
type Story = StoryObj<typeof meta>

/** The first tab opens the first panel, and so on. */
export const Default: Story = {
  render: (args) => (
    <UnderlinePanels {...args}>
      <UnderlinePanels.Tab>All</UnderlinePanels.Tab>
      <UnderlinePanels.Tab>Applied</UnderlinePanels.Tab>
      <UnderlinePanels.Tab>Interviews</UnderlinePanels.Tab>
      <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>5 interviews scheduled.</UnderlinePanels.Panel>
    </UnderlinePanels>
  ),
}

/**
 * Keep a list of views, each with its items. One `map` makes the tabs and another makes the panels, so both follow the
 * same order. The counter is the size of each list.
 */
export const FilledFromData: Story = {
  parameters: showFile(transactionSource, true),
  render: () => <TransactionTabs />,
}

/** `leadingVisual` and `counter` go on each tab. The counter of the open tab is filled. */
export const IconsAndCounters: Story = {
  args: { 'aria-label': 'Applications by state' },
  render: (args) => (
    <UnderlinePanels {...args}>
      <UnderlinePanels.Tab leadingVisual={Layers} counter={24}>
        All
      </UnderlinePanels.Tab>
      <UnderlinePanels.Tab leadingVisual={Send} counter={12}>
        Applied
      </UnderlinePanels.Tab>
      <UnderlinePanels.Tab leadingVisual={Calendar} counter={5}>
        Interviews
      </UnderlinePanels.Tab>
      <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>5 interviews scheduled.</UnderlinePanels.Panel>
    </UnderlinePanels>
  ),
}

/** `defaultSelectedIndex` picks the tab that opens first. It counts from 0, and the component keeps the state. */
export const StartOnAnotherTab: Story = {
  args: { 'aria-label': 'Period', defaultSelectedIndex: 1 },
  render: (args) => (
    <UnderlinePanels {...args}>
      <UnderlinePanels.Tab>Week</UnderlinePanels.Tab>
      <UnderlinePanels.Tab>Month</UnderlinePanels.Tab>
      <UnderlinePanels.Panel>What you spent this week.</UnderlinePanels.Panel>
      <UnderlinePanels.Panel>What you spent this month.</UnderlinePanels.Panel>
    </UnderlinePanels>
  ),
}

/** Pass `selectedIndex` and `onSelect` to know which tab is open, or to open one from outside. */
export const YouKeepTheState: Story = {
  parameters: showFile(controlledSource),
  render: () => <ControlledTabs />,
}

/** When they do not fit, the tabs scroll sideways, with no visible bar. The open tab is brought into view. */
export const ManyTabs: Story = {
  args: { 'aria-label': 'Months' },
  render: (args) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August']
    return (
      <UnderlinePanels {...args}>
        {months.map((month) => (
          <UnderlinePanels.Tab key={month}>{month}</UnderlinePanels.Tab>
        ))}
        {months.map((month) => (
          <UnderlinePanels.Panel key={month}>What you spent in {month}.</UnderlinePanels.Panel>
        ))}
      </UnderlinePanels>
    )
  },
}
