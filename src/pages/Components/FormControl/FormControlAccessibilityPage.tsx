import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function FormControlAccessibilityPage() {
  return (
    <ComponentPage
      name="FormControl"
      slug="formcontrol"
      description="FormControl shows a labelled field and, optionally, a caption and a validation message, all linked to each other"
      status="Ready"
      source="src/components/molecules/FormControl"
      storybookId="molecules-formcontrol"
    >
      <p>
        FormControl does the linking that makes a field usable with a screen reader. The field keeps its own keyboard
        behavior: it is focused with Tab.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The label renders as a {c('label')} linked to the field by {c('for')}, so it is the accessible name.</li>
          <li>
            The caption and the validation message are linked to the field by {c('aria-describedby')}. The validation comes
            first, so a screen reader reads the problem before the context.
          </li>
          <li>A {c('danger')} validation sets {c('aria-invalid="true"')} on the field. A {c('success')} one does not.</li>
          <li>
            {c('required')} sets the attribute on the field. The asterisk is hidden from assistive technology, so the state
            is not announced twice.
          </li>
          <li>{c('disabled')} sets the attribute on the field, so a screen reader says it is unavailable.</li>
          <li>The label and the messages have at least 4.5:1 of contrast. The border of the field has at least 3:1.</li>
          <li>The ids are generated, so two fields on a page never share one.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[[c('Tab'), 'Moves focus to the field. The label, the caption and the message are not in the tab order.']]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Always have a label.</b> Use {c('FormControl.Label')}. Hide it with {c('visuallyHidden')} only when other
            visible text names the field. Never remove it.
          </li>
          <li>
            <b>Put the extra information in a caption.</b> The format and the rules go in {c('FormControl.Caption')}, not in
            the placeholder, which disappears when typing.
          </li>
          <li>
            <b>Put every message in the validation.</b> Errors and the text that confirms a fix go in{' '}
            {c('FormControl.Validation')}, with {c('danger')} or {c('success')}.
          </li>
          <li>
            <b>Do not hide the error in color only.</b> The message always comes with the red border, and it says what is
            wrong in words.
          </li>
          <li>
            <b>Keep it readable.</b> If you change the style, the text must not be cut at 200% zoom or with more text spacing.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Each field has a visible label that says what it is for.</li>
          <li>Clicking the label focuses the field.</li>
          <li>A screen reader says the label, the role, the state (required, invalid, disabled) and then the message and the caption.</li>
          <li>The contrast of the text is at least 4.5:1 and the border at least 3:1.</li>
          <li>At 320 CSS px and at 200% zoom, nothing is clipped.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
