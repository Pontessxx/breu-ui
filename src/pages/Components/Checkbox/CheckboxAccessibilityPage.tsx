import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function CheckboxAccessibilityPage() {
  return (
    <ComponentPage
      name="Checkbox"
      slug="checkbox"
      description="A checkbox is a form control for choosing one or more options, each one on or off"
      status="Ready"
      source="src/components/atoms/Checkbox"
      storybookId="atoms-checkbox"
    >
      <p>
        The Checkbox is a native {c('input type="checkbox"')} with a drawn box beside it. The browser gives the role, the
        state and the keyboard, and the component adds the label, the caption and the focus ring.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It renders an {c('input')} and a {c('label')} linked by {c('for')}, so the label is the accessible name and a click on it toggles the box.</li>
          <li>Role, checked state and disabled state come from the native input.</li>
          <li>The caption is linked to the input by {c('aria-describedby')}.</li>
          <li>{c('indeterminate')} sets the input to mixed and adds {c('aria-checked="mixed"')}.</li>
          <li>The drawn box and the icons are hidden from assistive technology.</li>
          <li>The focus ring shows only for the keyboard, with at least 3:1 of contrast.</li>
          <li>The border of the box has at least 3:1 against the background. The label and the caption have at least 4.5:1.</li>
          <li>The row is 1.5rem high, the minimum size for a touch target.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the checkbox, and on to the next one. A disabled checkbox is skipped.'],
            [c('Space'), 'Turns the checkbox on or off.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Do not hide the label.</b> It must be visible. Without text, pass {c('aria-label')}, and only when the context
            already shows what the box does.
          </li>
          <li>
            <b>Do not rely on the icon.</b> A leading icon is not announced. The label must say it all.
          </li>
          <li>
            <b>Name the group.</b> Put related checkboxes in a {c('CheckboxGroup')}, so the label is read before each option.
          </li>
          <li>
            <b>Validate the group.</b> One message, in the group. {c('validationStatus="error"')} only sets{' '}
            {c('aria-invalid')}.
          </li>
          <li>
            <b>Keep the spacing.</b> Leave room around the checkbox, so each target stays at 1.5rem and apart from the others.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Every checkbox has a visible label, clear without its icon.</li>
          <li>Tab reaches it, Space toggles it, and the focus ring is visible.</li>
          <li>A screen reader says the label, the role “checkbox”, the state (checked, not checked or mixed) and the caption.</li>
          <li>Zoom to 200% and reflow at 320 CSS px: the label is not clipped.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
