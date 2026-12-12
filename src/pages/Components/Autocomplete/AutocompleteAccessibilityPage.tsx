import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AutocompleteAccessibilityPage() {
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
        The Autocomplete follows the combobox pattern with a list. Focus stays in the text field the whole time, and the
        suggestion that is highlighted is announced, so people can type and choose without leaving the field.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            The field has the role {c('combobox')}, with {c('aria-autocomplete="list"')}, {c('aria-expanded')} and{' '}
            {c('aria-controls')} pointing to the list.
          </li>
          <li>
            The highlighted suggestion is set in {c('aria-activedescendant')}, so a screen reader reads it while focus stays in
            the field.
          </li>
          <li>
            The list has the role {c('listbox')} and each suggestion has the role {c('option')}, with {c('aria-selected')} for the
            chosen ones. In multiple mode, the list has {c('aria-multiselectable')}.
          </li>
          <li>While loading, the spinner row is a status, so the change is announced.</li>
          <li>A click on a suggestion does not take focus away from the field.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Type'), 'Filters the list and opens it.'],
            [c('↓'), 'Opens the list, or moves to the next suggestion.'],
            [c('↑'), 'Moves to the previous suggestion.'],
            [c('Enter'), 'Chooses the highlighted suggestion. In multiple mode, it toggles the suggestion and keeps the list open.'],
            [c('Esc'), 'Closes the list.'],
            [c('Backspace'), 'With tokens and an empty field, removes the last token.'],
            [c('Tab'), 'Moves on to the next element and closes the list.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Label the field.</b> Use a {c('FormControl')}, which gives the input a visible label. The label can be visually
            hidden, but it must exist.
          </li>
          <li>
            <b>Name the list.</b> Set {c('aria-label')} or {c('aria-labelledby')} on the {c('Autocomplete.Menu')}.
          </li>
          <li>
            <b>Clear suggestions.</b> The text of each item is its name. Icons are decorative.
          </li>
          <li>
            <b>Tell what was chosen.</b> In multiple mode, show the chosen items outside the list, or a count, so people know
            what is on after the list closes.
          </li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
