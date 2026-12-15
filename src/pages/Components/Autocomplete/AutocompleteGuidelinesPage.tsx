import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AutocompleteGuidelinesPage() {
  return (
    <ComponentPage
      name="Autocomplete"
      slug="autocomplete"
      description="Autocomplete lets people filter a list of options as they type, and pick one or more values for a field"
      status="Experimental"
      source="src/components/molecules/Autocomplete"
      storybookId="molecules-autocomplete"
    >
      <p>
        Use an Autocomplete when the list is too long to scan and people know part of what they want, like a branch or a
        merchant name. For a short list, use a Select or an ActionMenu.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li>
            <b>Label.</b> Required. It can be visually hidden, but it never goes away.
          </li>
          <li>
            <b>Input.</b> A text field, with the same sizes and states as the TextInput.
          </li>
          <li>
            <b>Overlay.</b> The box under the field. It appears while there is something to show.
          </li>
          <li>
            <b>Menu.</b> The list of suggestions. An item has text, an optional icon and a check when it is chosen.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="sort-and-filter" title="Sort and filter">
        <DocsSubsection id="sorting" title="Sorting">
          <p>
            Put the likely target first. Rank by how often an item is used, or sort alphabetically. The menu shows the items
            in the order you pass them.
          </p>
        </DocsSubsection>
        <DocsSubsection id="filtering" title="Filtering">
          <p>
            By default, an item shows when its text contains what was typed, ignoring case. Replace it with {c('filterFn')} for
            another rule, like matching only the start of a word. Do not turn filtering off: the list would not follow what
            people type.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="actions-only" title="Choose values, not actions">
          <p>
            An Autocomplete fills a field. To run an action, use an ActionMenu. To choose among a few options that are always
            visible, use a Segmented control.
          </p>
        </DocsSubsection>
        <DocsSubsection id="new-values" title="New values">
          <p>
            When people may enter something that is not in the list, add an {c('addNewItem')} row. Write it as an action with
            the typed value, like “Add “my-branch””, and show it only when nothing matches.
          </p>
        </DocsSubsection>
        <DocsSubsection id="empty-and-loading" title="Empty and loading states">
          <p>
            With no match, the list says “No results”. Change it to say what to do next. While suggestions come from a
            server, set {c('loading')}, so people know the list is not empty by mistake.
          </p>
        </DocsSubsection>
        <DocsSubsection id="icons" title="Icons">
          <p>Use a leading icon on all items, or on none.</p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
