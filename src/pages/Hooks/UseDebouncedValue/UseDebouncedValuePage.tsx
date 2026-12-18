import { useState } from 'react'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { useDebouncedValue } from '../../../hooks/useDebouncedValue.ts'
import { c, hookLink, stack } from '../helpers.tsx'
import { HookPage } from '../hook.tsx'

const IMPORTS = [
  "import { useState } from 'react'",
  "import { SearchField } from './components/molecules/SearchField/SearchField.tsx'",
  "import { useDebouncedValue } from './hooks/useDebouncedValue.ts'",
]

function SearchDemo() {
  const [query, setQuery] = useState('')
  const searched = useDebouncedValue(query, 400)
  return (
    <div style={stack}>
      <SearchField label="Search accounts" value={query} onChange={setQuery} />
      <p style={{ margin: 0 }}>
        Typed: <strong>{query || '–'}</strong>
      </p>
      <p style={{ margin: 0 }} data-testid="searched">
        Searched: <strong>{searched || '–'}</strong>
      </p>
    </div>
  )
}

export function UseDebouncedValuePage() {
  return (
    <HookPage
      name="useDebouncedValue"
      source="src/hooks/useDebouncedValue.ts"
      importFrom="./hooks/useDebouncedValue.ts"
      related={[
        <>{hookLink('useSafeTimeout')}: for a delay that runs a function, not one that holds a value.</>,
      ]}
    >
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Keep what the person types in a normal state, and use the delayed copy for the work that is costly: a request,
            a filter over a long list. The second line below only changes after 400 ms without typing.
          </p>
          <CodeExample
            imports={IMPORTS}
            name="AccountSearch"
            setup={`const [query, setQuery] = useState('')
const searched = useDebouncedValue(query, 400)`}
            code={`<SearchField label="Search accounts" value={query} onChange={setQuery} />
<p>Typed: {query}</p>
<p>Searched: {searched}</p>`}
          >
            <SearchDemo />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          columns={['Argument', 'Type', 'Default', 'Description']}
          rows={[
            [c('value'), c('T'), '–', 'The value to follow. Any type. An object or array should keep the same identity between renders, or the delay restarts every time.'],
            [c('delay'), c('number'), c('300'), 'Milliseconds without a change before the returned value follows.'],
          ]}
        />
        <p>It returns the delayed value, with the same type. The first render returns {c('value')} at once.</p>
      </DocsSection>

      <DocsSection id="guidelines" title="Guidelines">
        <ul>
          <li>The field itself stays instant. Only the work behind it waits, or typing feels broken.</li>
          <li>Do not use it to save a form. Save on blur or on a button, so nothing is lost if the page closes in the delay.</li>
        </ul>
      </DocsSection>
    </HookPage>
  )
}
