import type { Meta, StoryObj } from '@storybook/react-vite'
import { Archive, Pencil } from 'lucide-react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { ActionBar } from './ActionBar.tsx'
import { overflowOf, wait } from '../../../stories/overflow.ts'

const onEdit = fn()
const onArchive = fn()
const onDelete = fn()

const meta = {
  title: 'Tests/ActionBar',
  component: ActionBar,
  args: {
    'aria-label': 'Entry actions',
    children: (
      <>
        <ActionBar.IconButton icon={Pencil} aria-label="Edit" onClick={onEdit} />
        <ActionBar.Button onClick={onArchive}>Archive</ActionBar.Button>
        <ActionBar.Divider />
        <ActionBar.Button disabled onClick={onDelete}>Delete</ActionBar.Button>
      </>
    ),
  },
  beforeEach: () => [onEdit, onArchive, onDelete].forEach((mock) => mock.mockClear()),
} satisfies Meta<typeof ActionBar>

export default meta
type Story = StoryObj<typeof meta>

export const ArrowsMoveAndItIsOneTabStop: Story = {
  play: async ({ canvas, userEvent }) => {
    const edit = canvas.getByRole('button', { name: 'Edit' })
    const last = canvas.getByRole('button', { name: 'Delete' })
    await userEvent.tab()
    await expect(edit).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Archive' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(last).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(edit).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(last).toHaveFocus()
    await userEvent.keyboard('{Home}a')
    await expect(edit).toHaveFocus()
    await expect(canvas.getAllByRole('button').filter((button) => button.tabIndex === 0)).toEqual([edit])
  },
}

export const ClicksRunAndDisabledOnesDoNot: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Archive' }))
    canvas.getByRole('button', { name: 'Delete' }).click()
    await expect(onEdit).toHaveBeenCalledTimes(1)
    await expect(onArchive).toHaveBeenCalledTimes(1)
    await expect(onDelete).not.toHaveBeenCalled()
    await expect(canvas.getByRole('button', { name: 'Delete' })).toHaveAttribute('aria-disabled', 'true')
  },
}

export const WhatDoesNotFitGoesToTheMenu: Story = {
  args: {
    children: (
      <>
        <ActionBar.IconButton icon={Pencil} aria-label="Edit" />
        <ActionBar.Button>Duplicate</ActionBar.Button>
        <ActionBar.Button leadingVisual={Archive} onClick={onArchive}>Archive</ActionBar.Button>
        <ActionBar.Divider />
        <ActionBar.Button disabled>Delete</ActionBar.Button>
      </>
    ),
  },
  render: (args) => (
    <div style={{ width: '6rem' }}>
      <ActionBar {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const more = await canvas.findByRole('button', { name: 'More Entry actions items' })
    await expect(canvas.queryByRole('button', { name: 'Archive' })).not.toBeInTheDocument()
    // O "…" também é uma parada das setas.
    canvas.getByRole('button', { name: 'Edit' }).focus()
    await userEvent.keyboard('{End}')
    await expect(more).toHaveFocus()
    await userEvent.click(more)
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeVisible())
    await expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(screen.getByRole('menuitem', { name: 'Archive' }))
    await expect(onArchive).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument())
  },
}

/** Actions that get wider without the bar changing, as when the font loads, are measured again. */
export const ActionsThatWidenAreMeasuredAgain: Story = {
  args: {
    children: (
      <>
        <ActionBar.Button>Duplicate</ActionBar.Button>
        <ActionBar.Button>Archive</ActionBar.Button>
        <ActionBar.Button>Export</ActionBar.Button>
      </>
    ),
  },
  render: (args) => (
    <div data-box style={{ width: '24rem' }}>
      <ActionBar {...args} />
    </div>
  ),
  play: async ({ canvasElement, canvas }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-box]')!
    await wait(200)
    // Em 24rem, as três cabem.
    await expect(canvas.queryByRole('button', { name: 'More Entry actions items' })).not.toBeInTheDocument()
    box.querySelectorAll<HTMLElement>('[data-action-bar-entry] button').forEach((button) => (button.style.paddingInline = '3rem'))
    await wait(400)
    await expect(overflowOf(box, '[data-action-bar-entry]').past).toEqual([])
    await expect(canvas.getByRole('button', { name: 'More Entry actions items' })).toBeVisible()
  },
}
