import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { isReachable, scrollBox } from '../../../stories/layers.ts'
import { Button } from '../../atoms/Button/Button.tsx'
import { Autocomplete, type AutocompleteItem } from './Autocomplete.tsx'

const categories: AutocompleteItem[] = ['Housing', 'Food', 'Transport', 'Leisure'].map((name) => ({ id: name.toLowerCase(), text: name }))

type ExampleProps = {
  /** Recebe os ids escolhidos. */
  onChoose: (ids: string[]) => void
  onSubmit: () => void
}

function Single({ onChoose, onSubmit }: ExampleProps) {
  const [selected, setSelected] = useState<string[]>([])
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <Autocomplete>
        <Autocomplete.Input aria-label="Category" />
        <Autocomplete.Overlay>
          <Autocomplete.Menu
            aria-label="Categories"
            items={categories}
            selectedItemIds={selected}
            onSelectedChange={(item) => {
              const { id } = item as AutocompleteItem
              setSelected([id])
              onChoose([id])
            }}
          />
        </Autocomplete.Overlay>
      </Autocomplete>
      <Button type="submit">Save</Button>
    </form>
  )
}

function Multiple({ onChoose }: ExampleProps) {
  const [selected, setSelected] = useState(['housing', 'food'])
  const change = (ids: string[]) => {
    setSelected(ids)
    onChoose(ids)
  }
  return (
    <Autocomplete>
      <Autocomplete.Input
        aria-label="Category"
        tokens={categories.filter((item) => selected.includes(item.id))}
        onTokenRemove={(id) => change(selected.filter((other) => other !== id))}
      />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          selectionVariant="multiple"
          items={categories}
          selectedItemIds={selected}
          onSelectedChange={(items) => change((items as AutocompleteItem[]).map((item) => item.id))}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

const meta = {
  title: 'Tests/Autocomplete',
  component: Single,
  args: { onChoose: fn(), onSubmit: fn() },
  decorators: [(Story) => <div style={{ maxWidth: '20rem', minHeight: '14rem' }}><Story /></div>],
} satisfies Meta<typeof Single>

export default meta
type Story = StoryObj<typeof meta>

/** A sugestão ativa: o foco fica no campo, que aponta para ela. */
const active = (field: HTMLElement) => document.getElementById(field.getAttribute('aria-activedescendant') ?? '')

export const TypingFilters: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await expect(field).toHaveAttribute('aria-expanded', 'false')
    await userEvent.type(field, 'O')
    await waitFor(() => expect(screen.getByRole('listbox', { name: 'Categories' })).toBeVisible())
    await expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Housing', 'Food', 'Transport'])
    await userEvent.type(field, 'o')
    await expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Food'])
    await expect(field).toHaveFocus()
  },
}

export const KeyboardChooses: Story = {
  play: async ({ args, canvas, userEvent, step }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    field.focus()
    await step('The arrow opens it on the first suggestion', async () => {
      await userEvent.keyboard('{ArrowDown}')
      await expect(field).toHaveAttribute('aria-expanded', 'true')
      await expect(active(field)).toHaveTextContent('Housing')
    })
    await step('Moving stops at the ends', async () => {
      await userEvent.keyboard('{ArrowUp}')
      await expect(active(field)).toHaveTextContent('Housing')
      await userEvent.keyboard('{ArrowDown>6/}')
      await expect(active(field)).toHaveTextContent('Leisure')
    })
    await step('Enter chooses, without sending the form', async () => {
      await userEvent.keyboard('{Enter}')
      await expect(field).toHaveValue('Leisure')
      await expect(field).toHaveAttribute('aria-expanded', 'false')
      await expect(args.onChoose).toHaveBeenCalledTimes(1)
      await expect(args.onChoose).toHaveBeenCalledWith(['leisure'])
      await expect(args.onSubmit).not.toHaveBeenCalled()
    })
    await step('With the list closed, Enter sends the form', async () => {
      await userEvent.keyboard('{Enter}')
      await expect(args.onSubmit).toHaveBeenCalledTimes(1)
    })
  },
}

/** After a choice the list gets shorter. The active suggestion has to be one that is still there. */
export const ReopensOnAValidSuggestion: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    field.focus()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{Enter}')
    await expect(field).toHaveValue('Transport')
    await userEvent.keyboard('{ArrowDown}')
    await expect(screen.getAllByRole('option')).toHaveLength(1)
    await expect(active(field)).toHaveTextContent('Transport')
    await userEvent.keyboard('{Enter}')
    await expect(args.onChoose).toHaveBeenCalledTimes(2)
    await expect(field).toHaveAttribute('aria-expanded', 'false')
  },
}

export const MouseChooses: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.type(field, 'tr')
    await userEvent.click(screen.getByRole('option', { name: 'Transport' }))
    await expect(field).toHaveValue('Transport')
    await expect(field).toHaveFocus()
    await expect(field).toHaveAttribute('aria-expanded', 'false')
    await expect(args.onChoose).toHaveBeenCalledWith(['transport'])
  },
}

export const EscapeKeepsTheText: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.type(field, 'fo')
    await userEvent.keyboard('{Escape}')
    await expect(field).toHaveAttribute('aria-expanded', 'false')
    await expect(field).toHaveValue('fo')
    await expect(field).toHaveFocus()
    await expect(args.onChoose).not.toHaveBeenCalled()
  },
}

export const LeavingCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.type(field, 'fo')
    await expect(field).toHaveAttribute('aria-expanded', 'true')
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
    await expect(field).toHaveAttribute('aria-expanded', 'false')
  },
}

export const SaysWhenNothingMatches: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.type(field, 'xyz')
    await waitFor(() => expect(screen.getByText('No results')).toBeVisible())
    await expect(screen.queryByRole('option')).not.toBeInTheDocument()
    await expect(field).not.toHaveAttribute('aria-activedescendant')
  },
}

export const MultipleKeepsTheListOpen: Story = {
  render: (args) => <Multiple {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    field.focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(screen.getByRole('option', { name: 'Food' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(screen.getByRole('option', { name: 'Leisure' }))
    await expect(args.onChoose).toHaveBeenLastCalledWith(['housing', 'food', 'leisure'])
    await userEvent.click(screen.getByRole('option', { name: 'Food' }))
    await expect(args.onChoose).toHaveBeenLastCalledWith(['housing', 'leisure'])
    await expect(field).toHaveAttribute('aria-expanded', 'true')
    await expect(field).toHaveFocus()
  },
}

export const BackspaceRemovesTheLastToken: Story = {
  render: (args) => <Multiple {...args} />,
  play: async ({ args, canvas, userEvent, step }) => {
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await step('With text, it only erases the text', async () => {
      await userEvent.type(field, 'a{Backspace}')
      await expect(field).toHaveValue('')
      await expect(args.onChoose).not.toHaveBeenCalled()
    })
    await step('With the field empty, it removes the token', async () => {
      await userEvent.keyboard('{Backspace}')
      await expect(args.onChoose).toHaveBeenCalledTimes(1)
      await expect(args.onChoose).toHaveBeenCalledWith(['housing'])
    })
  },
}

const onAdd = fn()

export const AddsANewItem: Story = {
  render: () => (
    <Autocomplete>
      <Autocomplete.Input aria-label="Category" />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          items={categories}
          selectedItemIds={[]}
          addNewItem={{ id: 'pets', text: 'Add “Pets”', handleAddItem: onAdd }}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  ),
  play: async ({ canvas, userEvent }) => {
    onAdd.mockClear()
    const field = canvas.getByRole('combobox', { name: 'Category' })
    await userEvent.type(field, 'pets')
    await expect(active(field)).toHaveTextContent('Add “Pets”')
    await userEvent.keyboard('{Enter}')
    await expect(onAdd).toHaveBeenCalledTimes(1)
    await expect(onAdd).toHaveBeenCalledWith({ id: 'pets', text: 'Add “Pets”' })
    await expect(field).toHaveAttribute('aria-expanded', 'false')
  },
}

/** Inside a container that scrolls, like a table, the suggestions are not cut by its edge. */
export const ListIsNotCutByAScrollingContainer: Story = {
  decorators: [(Story) => <div style={scrollBox}><Story /></div>],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Category' }))
    await userEvent.keyboard('{ArrowDown}')
    const options = await screen.findAllByRole('option')
    const last = options[options.length - 1]
    await waitFor(() => expect(isReachable(last)).toBe(true))
    await userEvent.click(last)
    await expect(args.onChoose).toHaveBeenCalledTimes(1)
  },
}
