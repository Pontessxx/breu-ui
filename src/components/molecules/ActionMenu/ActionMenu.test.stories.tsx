import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import { Button } from '../../atoms/Button/Button.tsx'
import { ActionList } from '../ActionList/ActionList.tsx'
import { ActionMenu } from './ActionMenu.tsx'

type ExampleProps = { onSelect: (item: string) => void }

function Example({ onSelect }: ExampleProps) {
  return (
    <>
      <ActionMenu>
        <ActionMenu.Button>Actions</ActionMenu.Button>
        <ActionMenu.Overlay>
          <ActionList.Item onSelect={() => onSelect('edit')}>Edit</ActionList.Item>
          <ActionList.Item onSelect={() => onSelect('duplicate')}>Duplicate</ActionList.Item>
          <ActionList.Item onSelect={() => onSelect('delete')}>Delete</ActionList.Item>
        </ActionMenu.Overlay>
      </ActionMenu>
      <Button>Outside</Button>
    </>
  )
}

const meta = {
  title: 'Tests/ActionMenu',
  component: Example,
  args: { onSelect: fn() },
  decorators: [(Story) => <div style={{ minHeight: '14rem' }}><Story /></div>],
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const ClickOpensOnTheFirstItem: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Actions' })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByRole('menu', { name: 'Actions' })).toBeVisible())
    await expect(canvas.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
    await userEvent.click(button)
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
  },
}

export const ArrowsOpenFromTheButton: Story = {
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Actions' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
    await userEvent.keyboard('{Escape}{ArrowUp}')
    await expect(canvas.getByRole('menuitem', { name: 'Delete' })).toHaveFocus()
  },
}

export const KeyboardMovesThroughTheItems: Story = {
  play: async ({ canvas, userEvent, step }) => {
    const item = (name: string) => canvas.getByRole('menuitem', { name })
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))
    await step('Arrows go around', async () => {
      await userEvent.keyboard('{ArrowDown}')
      await expect(item('Duplicate')).toHaveFocus()
      await userEvent.keyboard('{ArrowUp}{ArrowUp}')
      await expect(item('Delete')).toHaveFocus()
      await userEvent.keyboard('{ArrowDown}')
      await expect(item('Edit')).toHaveFocus()
    })
    await step('End and Home', async () => {
      await userEvent.keyboard('{End}')
      await expect(item('Delete')).toHaveFocus()
      await userEvent.keyboard('{Home}')
      await expect(item('Edit')).toHaveFocus()
    })
    await step('The first letter', async () => {
      await userEvent.keyboard('d')
      await expect(item('Duplicate')).toHaveFocus()
      await userEvent.keyboard('d')
      await expect(item('Delete')).toHaveFocus()
    })
  },
}

export const EscapeClosesAndReturnsFocus: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Actions' })
    await userEvent.click(button)
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
    await expect(button).toHaveFocus()
    await expect(args.onSelect).not.toHaveBeenCalled()
  },
}

export const ChoosingRunsTheActionOnce: Story = {
  play: async ({ args, canvas, userEvent, step }) => {
    const button = canvas.getByRole('button', { name: 'Actions' })
    await step('With the keyboard', async () => {
      await userEvent.click(button)
      await userEvent.keyboard('{ArrowDown}{Enter}')
      await expect(args.onSelect).toHaveBeenCalledTimes(1)
      await expect(args.onSelect).toHaveBeenCalledWith('duplicate')
      await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
      await expect(button).toHaveFocus()
    })
    await step('With the mouse', async () => {
      await userEvent.click(button)
      await userEvent.click(canvas.getByRole('menuitem', { name: 'Delete' }))
      await expect(args.onSelect).toHaveBeenCalledTimes(2)
      await expect(args.onSelect).toHaveBeenLastCalledWith('delete')
      await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
    })
  },
}

export const ClickOutsideCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Outside' }))
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Outside' })).toHaveFocus()
  },
}

export const TabCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))
    await userEvent.tab()
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
  },
}

/** A blocked item can be reached, so people find out why, but it does nothing. */
export const BlockedItemsDoNothing: Story = {
  render: ({ onSelect }) => (
    <ActionMenu>
      <ActionMenu.Button>Actions</ActionMenu.Button>
      <ActionMenu.Overlay>
        <ActionList.Item disabled onSelect={() => onSelect('duplicate')}>Duplicate</ActionList.Item>
        <ActionList.Item inactiveText="Unavailable due to an outage" onSelect={() => onSelect('export')}>Export</ActionList.Item>
      </ActionMenu.Overlay>
    </ActionMenu>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))
    const [disabled, inactive] = canvas.getAllByRole('menuitem')
    await expect(disabled).toHaveFocus()
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Enter}{ArrowDown}')
    await expect(inactive).toHaveFocus()
    await expect(inactive).toHaveAccessibleDescription('Unavailable due to an outage')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSelect).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.getByRole('menu')).toBeVisible())
  },
}

function Selection({ variant }: { variant: 'single' | 'multiple' }) {
  const [picked, setPicked] = useState(['Food'])
  const pick = (name: string) =>
    setPicked((now) => (variant === 'single' ? [name] : now.includes(name) ? now.filter((other) => other !== name) : [...now, name]))
  return (
    <ActionMenu>
      <ActionMenu.Button>Categories</ActionMenu.Button>
      <ActionMenu.Overlay>
        <ActionList selectionVariant={variant} aria-label="Categories">
          {['Food', 'Housing', 'Health'].map((name) => (
            <ActionList.Item key={name} selected={picked.includes(name)} onSelect={() => pick(name)}>
              {name}
            </ActionList.Item>
          ))}
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  )
}

export const SingleSelectionClosesTheMenu: Story = {
  render: () => <Selection variant="single" />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Categories' })
    await userEvent.click(button)
    await expect(canvas.getByRole('menuitemradio', { name: 'Food' })).toBeChecked()
    await userEvent.click(canvas.getByRole('menuitemradio', { name: 'Housing' }))
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
    await userEvent.click(button)
    await expect(canvas.getByRole('menuitemradio', { name: 'Housing' })).toBeChecked()
    await expect(canvas.getByRole('menuitemradio', { name: 'Food' })).not.toBeChecked()
  },
}

export const MultipleSelectionKeepsTheMenuOpen: Story = {
  render: () => <Selection variant="multiple" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Categories' }))
    const health = canvas.getByRole('menuitemcheckbox', { name: 'Health' })
    await userEvent.click(health)
    await expect(health).toBeChecked()
    await expect(canvas.getByRole('menuitemcheckbox', { name: 'Food' })).toBeChecked()
    await waitFor(() => expect(canvas.getByRole('menu')).toBeVisible())
  },
}

export const Submenu: Story = {
  render: ({ onSelect }) => (
    <ActionMenu>
      <ActionMenu.Button>Actions</ActionMenu.Button>
      <ActionMenu.Overlay>
        <ActionList.Item>Edit</ActionList.Item>
        <ActionMenu>
          <ActionMenu.Anchor>
            <ActionList.Item>Move to</ActionList.Item>
          </ActionMenu.Anchor>
          <ActionMenu.Overlay>
            <ActionList.Item onSelect={() => onSelect('archive')}>Archive</ActionList.Item>
            <ActionList.Item onSelect={() => onSelect('trash')}>Trash</ActionList.Item>
          </ActionMenu.Overlay>
        </ActionMenu>
      </ActionMenu.Overlay>
    </ActionMenu>
  ),
  play: async ({ args, canvas, userEvent, step }) => {
    const button = canvas.getByRole('button', { name: 'Actions' })
    const item = (name: string) => canvas.getByRole('menuitem', { name })
    await userEvent.click(button)
    await userEvent.keyboard('{ArrowDown}')
    await step('Right opens it and left closes only it', async () => {
      await userEvent.keyboard('{ArrowRight}')
      await expect(item('Archive')).toHaveFocus()
      await userEvent.keyboard('{ArrowLeft}')
      await expect(item('Move to')).toHaveFocus()
      await expect(item('Move to')).toHaveAttribute('aria-expanded', 'false')
      await expect(button).toHaveAttribute('aria-expanded', 'true')
    })
    await step('Choosing closes every level', async () => {
      await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}')
      await expect(args.onSelect).toHaveBeenCalledTimes(1)
      await expect(args.onSelect).toHaveBeenCalledWith('trash')
      await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
      await expect(button).toHaveFocus()
    })
  },
}
