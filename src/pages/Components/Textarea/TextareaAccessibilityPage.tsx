import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TextareaAccessibilityPage() {
  return (
    <ComponentPage
      name="Textarea"
      slug="textarea"
      description="Textarea is used to set a value that is multiple lines of text"
      status="Ready"
      source="src/components/atoms/Textarea"
      storybookId="atoms-textarea"
    >
      <p>
        The Textarea is a native {c('textarea')}, so the role, the value and the keyboard come from the browser. It is focused
        with Tab, accepts typing, and Enter adds a new line. The FormControl adds the label and the links.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>Inside a FormControl, the label is a {c('label')} linked by {c('for')}, so it is the accessible name.</li>
          <li>The caption, the validation message and the counter are linked by {c('aria-describedby')}.</li>
          <li>An error sets {c('aria-invalid="true"')}: the red border and the screen reader state come from the same attribute.</li>
          <li>{c('required')} and {c('disabled')} are set on the textarea.</li>
          <li>
            With {c('characterLimit')}, past the limit the field is marked invalid, and the count says how many characters are
            over. The visible count is hidden from screen readers, and a status announces it after a pause of a bit more than half
            a second, so the reader is not interrupted on every key.
          </li>
          <li>The label and the messages have at least 4.5:1 of contrast. The border has at least 3:1.</li>
          <li>The box can be resized and the text can be zoomed, with no horizontal scroll.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Always have a visible label.</b> Use a FormControl. Hide it only when visible text already names the field, and the
            accessible name must match or contain that text.
          </li>
          <li>
            <b>Never use the placeholder as the label.</b> It disappears, and its color is often too light.
          </li>
          <li>
            <b>Put instructions in a caption.</b> They are linked to the field and stay on the screen.
          </li>
          <li>
            <b>Explain the error.</b> The validation says what is wrong and how to fix it. Color alone is not enough.
          </li>
          <li>
            <b>Use the right autocomplete.</b> For personal data, like an address, set {c('autoComplete')} to the matching value.
          </li>
          <li>
            <b>Do not block the paste or the typing.</b> A character limit informs. It does not stop people from writing.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The label has a {c('for')} that matches the {c('id')} of the textarea, and it is above the box.</li>
          <li>The caption is below the box, and the textarea has {c('aria-describedby')} pointing to it.</li>
          <li>A required field has an asterisk in the label and {c('required')} on the textarea.</li>
          <li>An invalid field has {c('aria-invalid="true"')} and a message that explains the error.</li>
          <li>A disabled field has the {c('disabled')} attribute.</li>
          <li>With a screen reader, type past a {c('characterLimit')} and confirm the count is read once, after you stop typing.</li>
        </ul>
        <p>
          The Primer page also asks for a 24 × 24 CSS px target, for contrast and for reflow at 320 CSS px. The box has the
          width of its container, so it reflows. The checks on the screen reader count have not been done in a browser yet.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
