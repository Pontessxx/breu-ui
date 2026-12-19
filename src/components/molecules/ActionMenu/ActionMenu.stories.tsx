import { ChevronRight, Copy, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from './ActionMenu.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/ActionMenu',
  component: ActionMenu,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'open'),
    inCategory('Behavior', 'onOpenChange'),
    noControl('children', 'onOpenChange'),
  ),
  decorators: [(Story) => <div style={{ minHeight: '14rem' }}><Story /></div>],
} satisfies Meta<typeof ActionMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <>
        <ActionMenu.Button>Dropdown menu</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Item>Menu item 1</ActionList.Item>
          <ActionList.Item>Menu item 2</ActionList.Item>
          <ActionList.Item>Menu item 3</ActionList.Item>
        </ActionMenu.Overlay>
      </>
    ),
  },
}

export const WithVisualsAndDanger: Story = {
  args: {
    children: (
      <>
        <ActionMenu.Button>Actions</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Group>
            <ActionList.GroupHeading>Job</ActionList.GroupHeading>
            <ActionList.Item>
              <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
              Edit
            </ActionList.Item>
            <ActionList.Item>
              <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
              Duplicate
            </ActionList.Item>
          </ActionList.Group>
          <ActionList.Divider />
          <ActionList.Item variant="danger">
            <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
            Delete
          </ActionList.Item>
        </ActionMenu.Overlay>
      </>
    ),
  },
}

export const WithDisabledAndInactive: Story = {
  args: {
    children: (
      <>
        <ActionMenu.Button>Actions</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Item>Edit</ActionList.Item>
          <ActionList.Item disabled>Duplicate</ActionList.Item>
          <ActionList.Item inactiveText="Unavailable due to an outage">Export</ActionList.Item>
        </ActionMenu.Overlay>
      </>
    ),
  },
}

function SingleSelectMenu() {
    const [fruit, setFruit] = useState('Banana')
    return (
      <ActionMenu>
        <ActionMenu.Button>{`Fruit: ${fruit}`}</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList selectionVariant="single">
            {['Apple', 'Banana', 'Cherry'].map((name) => (
              <ActionList.Item key={name} selected={fruit === name} onSelect={() => setFruit(name)}>
                {name}
              </ActionList.Item>
            ))}
          </ActionList>
        </ActionMenu.Overlay>
      </ActionMenu>
  )
}

export const SingleSelect: Story = { args: { children: null }, render: () => <SingleSelectMenu /> }

function MultiSelectMenu() {
    const [picked, setPicked] = useState(new Set(['Apple']))
    const toggle = (name: string) =>
      setPicked((current) => {
        const next = new Set(current)
        if (!next.delete(name)) next.add(name)
        return next
      })
    return (
      <ActionMenu>
        <ActionMenu.Button>{`Fruits (${picked.size})`}</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList selectionVariant="multiple">
            {['Apple', 'Banana', 'Cherry'].map((name) => (
              <ActionList.Item key={name} selected={picked.has(name)} onSelect={() => toggle(name)}>
                {name}
              </ActionList.Item>
            ))}
          </ActionList>
        </ActionMenu.Overlay>
      </ActionMenu>
  )
}

export const MultiSelect: Story = { args: { children: null }, render: () => <MultiSelectMenu /> }

export const WithDividers: Story = {
  args: {
    children: (
      <>
        <ActionMenu.Button>Open menu</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList showDividers>
            {['one', 'two', 'three'].map((n) => (
              <ActionList.Item key={n}>
                Item {n}
                <ActionList.Description variant="block">Description for item {n}</ActionList.Description>
              </ActionList.Item>
            ))}
          </ActionList>
        </ActionMenu.Overlay>
      </>
    ),
  },
}

export const WithSubmenu: Story = {
  args: {
    children: (
      <>
        <ActionMenu.Button>Open menu</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Item>Item one</ActionList.Item>
          <ActionList.Item>Item two</ActionList.Item>
          <ActionMenu>
            <ActionMenu.Anchor>
              <ActionList.Item>
                Item with submenus
                <ActionList.TrailingVisual><ChevronRight /></ActionList.TrailingVisual>
              </ActionList.Item>
            </ActionMenu.Anchor>
            <ActionMenu.Overlay>
              <ActionList.Item>Submenu item 1</ActionList.Item>
              <ActionList.Item>Submenu item 2</ActionList.Item>
            </ActionMenu.Overlay>
          </ActionMenu>
        </ActionMenu.Overlay>
      </>
    ),
  },
}
