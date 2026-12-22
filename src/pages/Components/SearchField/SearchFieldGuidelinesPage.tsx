import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { SearchField } from '../../../components/molecules/SearchField/SearchField.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

function Sample({ label, placeholder }: { label: string; placeholder?: string }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: '100%', maxWidth: '14rem' }}>
      <SearchField label={label} placeholder={placeholder} value={value} onChange={setValue} />
    </div>
  )
}

export function SearchFieldGuidelinesPage() {
  return (
    <ComponentPage
      name="SearchField"
      slug="searchfield"
      description="SearchField is a text field made for searching, with a clear button"
      status="Ready"
      source="src/components/molecules/SearchField"
      storybookId="molecules-searchfield"
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Search icon', 'Tells what the field is for. Decorative.'],
            ['Input', 'Where people type. It is a search field, so some browsers and devices offer their own search key.'],
            ['Placeholder', 'Optional. An example of what to search for.'],
            ['Label', 'The name of the field. Hidden by default, or above the field with showLabel.'],
            ['Clear button', 'Appears when there is text. It empties the field and brings the focus back.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li><b>Filter as people type</b> when the list is on the same page and short enough. For a long list, wait for the end of the typing, or search on Enter.</li>
          <li><b>Show what changed.</b> Say how many results there are, and what to do when there are none.</li>
          <li><b>Put it close to what it filters,</b> usually right above the list.</li>
          <li><b>Make it wide enough</b> for the usual text. A search that cuts the text short hides what people typed.</li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <ul>
          <li>The <b>label</b> names what is searched: “Search transactions”, not only “Search”.</li>
          <li>The <b>placeholder</b> gives an example, like “Rent, salary…”. It disappears when people type, so it cannot hold information they need.</li>
        </ul>
        <DoDont
          do="Name what is searched, and give an example."
          dont="Do not repeat the word Search with nothing else to guide people."
          doSample={<Sample label="Search transactions" placeholder="Rent, salary…" />}
          dontSample={<Sample label="Search" placeholder="Search" />}
        />
      </DocsSection>

      <DocsSection id="other" title="When to use another one">
        <ul>
          <li>For a field that suggests values from a list as people type, and fills the field with the choice, use an {c('Autocomplete')}.</li>
          <li>For a field to type any other text, use a {c('TextInput')}.</li>
          <li>For choosing among a few options, use a {c('Select')} or a {c('SegmentedControl')}.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
