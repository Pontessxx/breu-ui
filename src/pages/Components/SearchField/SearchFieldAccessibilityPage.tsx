import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SearchFieldAccessibilityPage() {
  return (
    <ComponentPage
      name="SearchField"
      slug="searchfield"
      description="SearchField is a text field made for searching, with a clear button"
      status="Ready"
      source="src/components/molecules/SearchField"
      storybookId="molecules-searchfield"
    >
      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The input is {c('type="search"')}, so assistive technology announces a search field (the {c('searchbox')} role).</li>
          <li>The label is required. Hidden, it becomes the {c('aria-label')}. With {c('showLabel')}, it is a real {c('label')} linked to the input, and clicking it focuses the field.</li>
          <li>The search icon is decoration, and hidden from assistive technology.</li>
          <li>The clear button is a real {c('button')}, named “Clear search”. It appears only when there is text.</li>
          <li>After clearing, the focus goes back to the input, so people can type again right away.</li>
          <li>The controls have a visible focus ring.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Name what is searched</b> in the label.</li>
          <li><b>Do not use the placeholder as the label.</b> It disappears when people type and often has low contrast.</li>
          <li><b>Tell people about the results.</b> When the list changes as people type, say how many results there are in a place that assistive technology reads, such as a live region with {c('role="status"')}.</li>
          <li><b>If you wrap the field in a form,</b> wrap it in a {c('role="search"')} landmark too, so people can jump to it.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Moves focus to the field, then to the clear button when it is there.'],
            ['Enter, Space', 'On the clear button, empties the field and focuses it.'],
            ['Escape', 'In some browsers, clears a search field. The native behavior was not changed.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The field is announced as a search field, with its name.</li>
          <li>The clear button shows up after typing, empties the field and returns the focus to it.</li>
          <li>The results are announced after the list changes.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
