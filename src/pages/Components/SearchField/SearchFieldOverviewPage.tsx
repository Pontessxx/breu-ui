import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { SearchField } from './components/molecules/SearchField/SearchField.tsx'"

function Example({ showLabel = false }: { showLabel?: boolean }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: '100%', maxWidth: '16rem' }}>
      <SearchField label="Search transactions" placeholder="Rent, salary…" value={value} onChange={setValue} showLabel={showLabel} />
    </div>
  )
}

export function SearchFieldOverviewPage() {
  return (
    <ComponentPage
      name="SearchField"
      slug="searchfield"
      description="SearchField is a text field made for searching, with a clear button"
      status="Ready"
      source="src/components/molecules/SearchField"
      storybookId="molecules-searchfield"
    >
      <p>
        SearchField is a text field made for searching. It has a search icon, and a button to clear the text that appears as
        soon as there is something to clear. It does not search by itself: it hands the text to you, and you filter the list.
        For a field to type any other text, use a {c('TextInput')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The page keeps the text: pass {c('value')} and {c('onChange')}. {c('label')} is required, and gives the field
            its name. By default it is only for screen readers.
          </p>
          <CodeExample
            imports={["import { useState } from 'react'", IMPORT]}
            name="DefaultSearchField"
            code={`function Example() {
  const [value, setValue] = useState('')
  return (
    <SearchField label="Search transactions" placeholder="Rent, salary…" value={value} onChange={setValue} />
  )
}`}
          >
            <Example />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="label" title="With a visible label">
          <p>
            {c('showLabel')} shows the label above the field. Use it when search is the subject of the block. In a side menu or
            a toolbar, where the icon and the placeholder are enough, leave it hidden.
          </p>
          <CodeExample
            imports={["import { useState } from 'react'", IMPORT]}
            name="SearchFieldWithLabel"
            code={`function Example() {
  const [value, setValue] = useState('')
  return (
    <SearchField label="Search transactions" showLabel value={value} onChange={setValue} />
  )
}`}
          >
            <Example showLabel />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('value'), c('string'), 'Required', 'The text of the field. You keep this state.'],
            [c('onChange'), c('(value: string) => void'), 'Required', 'Called with the new text, on typing and on clearing.'],
            [c('label'), c('string'), 'Required', 'The name of the field. It goes to screen readers and, with showLabel, appears above the field.'],
            [c('placeholder'), c('string'), '–', 'An example of what to search for. It does not replace the label.'],
            [c('showLabel'), c('boolean'), c('false'), 'Shows the label on screen.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
