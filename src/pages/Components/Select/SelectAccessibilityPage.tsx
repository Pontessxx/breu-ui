import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SelectAccessibilityPage() {
  return (
    <ComponentPage
      name="Select"
      slug="select"
      description="Select is for choosing a single option from a dropdown list of predefined choices"
      status="Ready"
      source="src/components/atoms/Select"
      storybookId="atoms-select"
    >
      <p>
        The Select follows the select-only combobox pattern: the focus stays on the button, and the highlighted option is
        announced with {c('aria-activedescendant')}. It is not a native {c('select')}, so the browser does not provide the
        behavior, and the component does.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            The button has the role {c('combobox')}, with {c('aria-haspopup="listbox"')}, {c('aria-expanded')} and{' '}
            {c('aria-controls')} pointing to the list. Its value is the chosen text.
          </li>
          <li>
            The list has the role {c('listbox')}, named by the Select. Each option has the role {c('option')} with{' '}
            {c('aria-selected')}. A group has the role {c('group')}, named by its title.
          </li>
          <li>
            A disabled option has {c('aria-disabled')}, cannot be chosen, and the arrow keys skip it. A disabled Select has the{' '}
            {c('disabled')} attribute.
          </li>
          <li>The label of the FormControl is linked to the button, so it is the accessible name.</li>
          <li>The caption and the validation message are linked by {c('aria-describedby')}.</li>
          <li>An error sets {c('aria-invalid="true"')}, and {c('required')} sets {c('aria-required')}.</li>
          <li>A click on an option does not take the focus away from the button.</li>
          <li>The label, the value and the messages have at least 4.5:1 of contrast. The border and the arrow have at least 3:1.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the Select, and on to the next element. A disabled Select is skipped.'],
            [c('Enter  Space  ↓'), 'Opens the list, with the chosen option highlighted. With the list open, Enter and Space choose the highlighted option.'],
            [c('↓ ↑'), 'Moves to the next or the previous option. Disabled options are skipped.'],
            [c('Home  End'), 'Goes to the first or the last option.'],
            [c('A letter'), 'Goes to the next option that starts with it. Opens the list if closed.'],
            [c('Esc'), 'Closes the list and keeps the focus on the Select.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Give a visible label.</b> Use a {c('FormControl')}. Hide the label only when other visible text names the
            field, and the accessible name must match or contain that text.
          </li>
          <li>
            <b>Do not use the placeholder as a label.</b> It disappears and is a weak name.
          </li>
          <li>
            <b>Put the extra information in a caption.</b> The text of an option should be clear on its own.
          </li>
          <li>
            <b>Explain the error.</b> The validation says what is wrong and how to fix it, not only that the field is red.
          </li>
          <li>
            <b>Do not change the context on choosing.</b> Choosing an option should not send the form or move the page, unless
            that is expected and clear.
          </li>
          <li>
            <b>Do not start an option with an emoji.</b> The typed letter would not find it.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The Select has a visible, descriptive label, and does not rely on the placeholder.</li>
          <li>Tab reaches it, Enter, Space or ↓ opens it, the arrows move, Enter chooses and Esc closes.</li>
          <li>A screen reader says the label, “combobox”, the state (collapsed or expanded) and the value, and reads each option as it is highlighted.</li>
          <li>With an error, the message is read after the label, and the field is invalid.</li>
          <li>Zoom to 200% and reflow at 320 CSS px: nothing is clipped.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
