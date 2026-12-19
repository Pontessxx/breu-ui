import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from 'lucide-react'
import { useState } from 'react'
import { Autocomplete, type AutocompleteItem } from './Autocomplete.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const categories: AutocompleteItem[] = ['Housing', 'Food', 'Transport', 'Leisure'].map((name) => ({ id: name, text: name }))

const meta = {
  title: 'Molecules/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    noControl('children'),
  ),
  args: { children: null },
  decorators: [(Story) => <div style={{ maxWidth: '20rem', minHeight: '14rem' }}><Story /></div>],
} satisfies Meta<typeof Autocomplete>

export default meta
type Story = StoryObj<typeof meta>

function SingleExample() {
  const [selected, setSelected] = useState<string[]>([])
  return (
    <Autocomplete>
      <Autocomplete.Input aria-label="Category" placeholder="Find a category" />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          items={categories}
          selectedItemIds={selected}
          onSelectedChange={(item) => setSelected([(item as AutocompleteItem).id])}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

export const Default: Story = { render: () => <SingleExample /> }

function MultipleExample() {
  const [selected, setSelected] = useState<string[]>(['main'])
  return (
    <Autocomplete>
      <Autocomplete.Input aria-label="Categories" placeholder="Find categories" />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          selectionVariant="multiple"
          items={categories}
          selectedItemIds={selected}
          onSelectedChange={(items) => setSelected((items as AutocompleteItem[]).map((item) => item.id))}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

export const MultiSelect: Story = { render: () => <MultipleExample /> }

function TokensExample() {
  const [selected, setSelected] = useState<string[]>(['main', 'release'])
  return (
    <Autocomplete>
      <Autocomplete.Input
        aria-label="Categories"
        placeholder="Find categories"
        tokens={categories.filter((item) => selected.includes(item.id))}
        onTokenRemove={(id) => setSelected((ids) => ids.filter((value) => value !== id))}
      />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          selectionVariant="multiple"
          items={categories}
          selectedItemIds={selected}
          onSelectedChange={(items) => setSelected((items as AutocompleteItem[]).map((item) => item.id))}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

export const MultiSelectWithTokens: Story = { render: () => <TokensExample /> }

function AddNewExample() {
  const [items, setItems] = useState(categories)
  const [value, setValue] = useState('Pets')
  const query = value.trim()
  const canAdd = query !== '' && !items.some((item) => item.text.toLowerCase() === query.toLowerCase())
  return (
    <Autocomplete>
      <Autocomplete.Input aria-label="Category" value={value} onChange={(event) => setValue(event.target.value)} />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          items={items}
          selectedItemIds={[]}
          addNewItem={canAdd ? { id: query, text: `Add “${query}”`, handleAddItem: (item) => setItems([...items, { id: item.id, text: item.id }]) } : undefined}
          onSelectedChange={(item) => setValue((item as AutocompleteItem).text)}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  )
}

export const AddNewItem: Story = { render: () => <AddNewExample /> }

export const Loading: Story = {
  render: () => (
    <Autocomplete>
      <Autocomplete.Input aria-label="Category" defaultValue="rel" />
      <Autocomplete.Overlay>
        <Autocomplete.Menu aria-label="Categories" items={[]} selectedItemIds={[]} loading />
      </Autocomplete.Overlay>
    </Autocomplete>
  ),
}

export const WithLeadingVisuals: Story = {
  render: () => (
    <Autocomplete>
      <Autocomplete.Input aria-label="Category" placeholder="Find a category" />
      <Autocomplete.Overlay>
        <Autocomplete.Menu
          aria-label="Categories"
          items={categories.map((item) => ({ ...item, leadingVisual: Tag }))}
          selectedItemIds={['main']}
        />
      </Autocomplete.Overlay>
    </Autocomplete>
  ),
}
