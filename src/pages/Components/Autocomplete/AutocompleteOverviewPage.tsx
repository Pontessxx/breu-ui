import { Tag } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Autocomplete, type AutocompleteItem } from '../../../components/molecules/Autocomplete/Autocomplete.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { FormControl } from '../../../components/molecules/FormControl/FormControl.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const AUTOCOMPLETE = "import { Autocomplete } from './components/molecules/Autocomplete/Autocomplete.tsx'"
const FORM_CONTROL = "import { FormControl } from './components/molecules/FormControl/FormControl.tsx'"
const REACT = "import { useState } from 'react'"

const categories: AutocompleteItem[] = ['Housing', 'Food', 'Transport', 'Leisure'].map((name) => ({ id: name, text: name }))
const CATEGORIES_CODE = `const categories = ['Housing', 'Food', 'Transport', 'Leisure'].map((name) => ({ id: name, text: name }))`

function SingleExample() {
  const [selected, setSelected] = useState<string[]>([])
  return (
    <div style={{ minHeight: '14rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <FormControl>
        <FormControl.Label>Category</FormControl.Label>
        <Autocomplete>
          <Autocomplete.Input placeholder="Find a category" />
          <Autocomplete.Overlay>
            <Autocomplete.Menu
              aria-label="Categories"
              items={categories}
              selectedItemIds={selected}
              onSelectedChange={(item) => setSelected([(item as AutocompleteItem).id])}
            />
          </Autocomplete.Overlay>
        </Autocomplete>
      </FormControl>
    </div>
  )
}

function MultipleExample() {
  const [selected, setSelected] = useState<string[]>(['main'])
  return (
    <div style={{ minHeight: '14rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <FormControl>
        <FormControl.Label>Categories</FormControl.Label>
        <Autocomplete>
          <Autocomplete.Input placeholder="Find categories" />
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
        <FormControl.Caption>{`${selected.length} selected`}</FormControl.Caption>
      </FormControl>
    </div>
  )
}

function TokensExample() {
  const [selected, setSelected] = useState<string[]>(['main', 'release'])
  return (
    <div style={{ minHeight: '14rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <FormControl>
        <FormControl.Label>Categories</FormControl.Label>
        <Autocomplete>
          <Autocomplete.Input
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
      </FormControl>
    </div>
  )
}

function AddNewExample() {
  const [items, setItems] = useState(categories)
  const [value, setValue] = useState('Pets')
  const query = value.trim()
  const canAdd = query !== '' && !items.some((item) => item.text.toLowerCase() === query.toLowerCase())
  return (
    <div style={{ minHeight: '14rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <FormControl>
        <FormControl.Label>Category</FormControl.Label>
        <Autocomplete>
          <Autocomplete.Input value={value} onChange={(event) => setValue(event.target.value)} />
          <Autocomplete.Overlay>
            <Autocomplete.Menu
              aria-label="Categories"
              items={items}
              selectedItemIds={[]}
              addNewItem={
                canAdd
                  ? { id: query, text: `Add “${query}”`, handleAddItem: (item) => setItems([...items, { id: item.id, text: item.id }]) }
                  : undefined
              }
              onSelectedChange={(item) => setValue((item as AutocompleteItem).text)}
            />
          </Autocomplete.Overlay>
        </Autocomplete>
      </FormControl>
    </div>
  )
}

export function AutocompleteOverviewPage() {
  return (
    <ComponentPage
      name="Autocomplete"
      slug="autocomplete"
      description="Autocomplete lets people filter a list of options as they type, and pick one or more values for a field"
      status="Experimental"
      source="src/components/molecules/Autocomplete"
      storybookId="molecules-autocomplete"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Compose the field from three parts: {c('Autocomplete.Input')} is the text field, {c('Autocomplete.Overlay')} is the
            box under it, and {c('Autocomplete.Menu')} is the list inside the box. The input goes inside a{' '}
            {c('FormControl')}, so it has a visible label. The menu needs a name too, with {c('aria-label')} or{' '}
            {c('aria-labelledby')}. Type to filter. Choosing a suggestion puts its text in the field and closes the list.
          </p>
          <CodeExample
            imports={[AUTOCOMPLETE, FORM_CONTROL, REACT]}
            name="DefaultAutocomplete"
            setup={`${CATEGORIES_CODE}
const [selected, setSelected] = useState<string[]>([])`}
            code={`<FormControl>
  <FormControl.Label>Category</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input placeholder="Find a category" />
    <Autocomplete.Overlay>
      <Autocomplete.Menu
        aria-label="Categories"
        items={categories}
        selectedItemIds={selected}
        onSelectedChange={(item) => setSelected([item.id])}
      />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>`}
          >
            <SingleExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="multi-select" title="Multi select">
          <p>
            With {c('selectionVariant="multiple"')}, choosing a suggestion toggles it and the list stays open. A check marks
            each chosen item, and {c('onSelectedChange')} receives the list of chosen items.
          </p>
          <CodeExample
            imports={[AUTOCOMPLETE, FORM_CONTROL, REACT]}
            name="MultiSelectAutocomplete"
            setup={`${CATEGORIES_CODE}
const [selected, setSelected] = useState<string[]>(['main'])`}
            code={`<FormControl>
  <FormControl.Label>Categories</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input placeholder="Find categories" />
    <Autocomplete.Overlay>
      <Autocomplete.Menu
        aria-label="Categories"
        selectionVariant="multiple"
        items={categories}
        selectedItemIds={selected}
        onSelectedChange={(items) => setSelected(items.map((item) => item.id))}
      />
    </Autocomplete.Overlay>
  </Autocomplete>
  <FormControl.Caption>{\`\${selected.length} selected\`}</FormControl.Caption>
</FormControl>`}
          >
            <MultipleExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="tokens" title="Multi select with tokens">
          <p>
            In multi select, pass the chosen items to {c('tokens')} on the input. Each one shows as a token inside the field,
            with an × to remove it. {c('onTokenRemove')} gets the id, and it also runs on Backspace when the field is empty.
            The menu keeps the check, so both views stay in step.
          </p>
          <CodeExample
            imports={[AUTOCOMPLETE, FORM_CONTROL, REACT]}
            name="TokensAutocomplete"
            setup={`${CATEGORIES_CODE}
const [selected, setSelected] = useState<string[]>(['main', 'release'])`}
            code={`<FormControl>
  <FormControl.Label>Categories</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input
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
        onSelectedChange={(items) => setSelected(items.map((item) => item.id))}
      />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>`}
          >
            <TokensExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="leading-visuals" title="With leading icons">
          <p>An item can carry a {c('leadingVisual')}. Use it on every item or on none.</p>
          <CodeExample
            imports={["import { Tag } from 'lucide-react'", AUTOCOMPLETE, FORM_CONTROL]}
            name="AutocompleteWithIcons"
            setup={CATEGORIES_CODE}
            code={`<FormControl>
  <FormControl.Label>Category</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input placeholder="Find a category" />
    <Autocomplete.Overlay>
      <Autocomplete.Menu
        aria-label="Categories"
        items={categories.map((item) => ({ ...item, leadingVisual: Tag }))}
        selectedItemIds={['main']}
      />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>`}
          >
            <div style={{ minHeight: '14rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <FormControl>
                <FormControl.Label>Category</FormControl.Label>
                <Autocomplete>
                  <Autocomplete.Input placeholder="Find a category" />
                  <Autocomplete.Overlay>
                    <Autocomplete.Menu
                      aria-label="Categories"
                      items={categories.map((item) => ({ ...item, leadingVisual: Tag }))}
                      selectedItemIds={['main']}
                    />
                  </Autocomplete.Overlay>
                </Autocomplete>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="add-new-item" title="Adding new items from input">
          <p>
            To accept a value that is not in the list, control the input with {c('value')} and {c('onChange')}, and pass{' '}
            {c('addNewItem')} to the menu. The row goes at the end of the list. Pass it only when the field has text and
            nothing matches it, and add the new item to {c('items')} in {c('handleAddItem')}.
          </p>
          <CodeExample
            imports={[AUTOCOMPLETE, FORM_CONTROL, REACT]}
            name="AddNewItemAutocomplete"
            setup={`${CATEGORIES_CODE}
const [items, setItems] = useState(categories)
const [value, setValue] = useState('Pets')
const query = value.trim()
const canAdd = query !== '' && !items.some((item) => item.text.toLowerCase() === query.toLowerCase())`}
            code={`<FormControl>
  <FormControl.Label>Category</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input value={value} onChange={(event) => setValue(event.target.value)} />
    <Autocomplete.Overlay>
      <Autocomplete.Menu
        aria-label="Categories"
        items={items}
        selectedItemIds={[]}
        addNewItem={
          canAdd
            ? {
                id: query,
                text: \`Add “\${query}”\`,
                handleAddItem: (item) => setItems([...items, { id: item.id, text: item.id }]),
              }
            : undefined
        }
        onSelectedChange={(item) => setValue(item.text)}
      />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>`}
          >
            <AddNewExample />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="loading" title="Loading">
          <p>
            While the suggestions load, set {c('loading')} on the menu. It shows a spinner and “Loading…”, and a screen reader
            hears it as a status.
          </p>
          <CodeExample
            imports={[AUTOCOMPLETE, FORM_CONTROL]}
            name="LoadingAutocomplete"
            code={`<FormControl>
  <FormControl.Label>Category</FormControl.Label>
  <Autocomplete>
    <Autocomplete.Input defaultValue="rel" />
    <Autocomplete.Overlay>
      <Autocomplete.Menu aria-label="Categories" items={[]} selectedItemIds={[]} loading />
    </Autocomplete.Overlay>
  </Autocomplete>
</FormControl>`}
          >
            <div style={{ minHeight: '8rem', width: '100%', maxWidth: '20rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <FormControl>
                <FormControl.Label>Category</FormControl.Label>
                <Autocomplete>
                  <Autocomplete.Input defaultValue="rel" />
                  <Autocomplete.Overlay>
                    <Autocomplete.Menu aria-label="Categories" items={[]} selectedItemIds={[]} loading />
                  </Autocomplete.Overlay>
                </Autocomplete>
              </FormControl>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="autocomplete" title="Autocomplete">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[[c('children'), c('ReactNode'), 'Required', 'Autocomplete.Input and Autocomplete.Overlay.']]}
          />
        </DocsSubsection>
        <DocsSubsection id="autocomplete-input" title="Autocomplete.Input">
          <p>
            Takes the props of a TextInput, like {c('id')}, {c('placeholder')} and {c('aria-invalid')}. Inside a{' '}
            {c('FormControl')} it gets the label, the caption and the error with no extra props.
          </p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('value'), c('string'), '–', 'Controls the text from outside. Use it with onChange.'],
              [c('defaultValue'), c('string'), '–', 'The text the first time, when the field keeps its own.'],
              [c('onChange'), c('(event) => void'), '–', 'Called as the text changes.'],
              [c('tokens'), c('AutocompleteItem[]'), '–', 'The chosen items, shown as tokens inside the field.'],
              [c('onTokenRemove'), c('(id: string) => void'), '–', 'Called by the × of a token, and by Backspace on an empty field.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="autocomplete-overlay" title="Autocomplete.Overlay">
          <p>
            The list is drawn at the end of the page, under the field and at least as wide as it, so a container that
            scrolls, such as a table or a dialog body, does not cut it. It opens above the field when there is no room below.
          </p>
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[[c('children'), c('ReactNode'), 'Required', 'The Autocomplete.Menu.']]}
          />
        </DocsSubsection>
        <DocsSubsection id="autocomplete-menu" title="Autocomplete.Menu">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('items'), c('AutocompleteItem[]'), 'Required', 'The suggestions: an id, a text and, optionally, a leadingVisual.'],
              [c('selectedItemIds'), c('string[]'), 'Required', 'The ids of the chosen items. They get a check.'],
              [c('aria-label'), c('string'), '–', 'Names the list. Use this or aria-labelledby.'],
              [c('aria-labelledby'), c('string'), '–', 'The id of the element that names the list.'],
              [c('selectionVariant'), c("'single' | 'multiple'"), c("'single'"), 'Single closes the list and fills the field. Multiple keeps it open.'],
              [c('onSelectedChange'), c('(selected) => void'), '–', 'Called with the item, or the list of chosen items in multiple.'],
              [c('filterFn'), c('(item, index) => boolean'), '–', 'Replaces the filter. The default compares the text, ignoring case.'],
              [c('addNewItem'), c('{ text, id?, handleAddItem }'), '–', 'A row at the end, for a value that does not exist.'],
              [c('emptyStateText'), c('ReactNode | false'), c("'No results'"), 'What to show with no suggestions. False hides the list.'],
              [c('loading'), c('boolean'), c('false'), 'Shows a spinner and “Loading…”.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
