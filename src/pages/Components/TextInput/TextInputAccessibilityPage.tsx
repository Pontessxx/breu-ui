import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TextInputAccessibilityPage() {
  return (
    <ComponentPage
      name="TextInput"
      slug="textinput"
      description="TextInput is used to set a value that is a single line of text"
      status="Ready"
      source="src/components/atoms/TextInput"
      storybookId="atoms-textinput"
    >
      <p>
        The TextInput is a native {c('input')}, so the role and the keyboard come from the browser: it is focused with Tab,
        and typing works as usual. The FormControl adds the label and the links.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>Inside a FormControl, the label is a {c('label')} linked by {c('for')}, so it is the accessible name.</li>
          <li>The caption and the validation message are linked by {c('aria-describedby')}.</li>
          <li>An error sets {c('aria-invalid="true"')}: the red border and the screen reader state come from the same attribute.</li>
          <li>{c('required')} and {c('disabled')} are set on the input.</li>
          <li>The icons and the short texts inside the field are hidden from assistive technology.</li>
          <li>The trailing action is a real button, with the {c('aria-label')} as its name and its own focus ring.</li>
          <li>While loading, the spinner is silent and a status says {c('loaderText')}.</li>
          <li>The label and the messages have at least 4.5:1 of contrast. The border has at least 3:1.</li>
          <li>The autofill is available with the {c('autoComplete')} attribute.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Always have a visible label.</b> Use a FormControl. Hide it only when visible text already names the field, and
            the accessible name must match or contain that text.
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
            <b>Do not rely on icons.</b> They are not announced. The label must say what the field is for.
          </li>
          <li>
            <b>Announce loading.</b> Set {c('loaderText')} to say what is loading, as “Checking the name”.
          </li>
          <li>
            <b>Use the right autocomplete.</b> For personal data, like a name or an email, set {c('autoComplete')} to the
            matching value.
          </li>
          <li>
            <b>A filter should say its effect.</b> When the field filters a list, tell how many results are left.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The field has a visible, descriptive label, and does not rely on the placeholder.</li>
          <li>With the icons hidden, its purpose is still clear.</li>
          <li>Clicking the label focuses the field. Tab reaches the field and then the trailing action.</li>
          <li>A screen reader says the label, then the state (required, invalid, disabled), the caption and the message.</li>
          <li>While loading, the screen reader says the loader text.</li>
          <li>Zoom to 200% and reflow at 320 CSS px: nothing is clipped.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
