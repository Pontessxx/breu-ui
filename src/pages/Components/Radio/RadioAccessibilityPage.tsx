import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function RadioAccessibilityPage() {
  return (
    <ComponentPage
      name="Radio"
      slug="radio"
      description="A radio button is a form control for choosing one option from a short list"
      status="Ready"
      source="src/components/atoms/Radio"
      storybookId="atoms-radio"
    >
      <p>
        A radio may not be used alone. It must be rendered in a group of related radios. The Radio is a native{' '}
        {c('input type="radio"')} with a drawn circle beside it, so the browser gives the role, the state and the keyboard.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>
            It renders an {c('input')} and a {c('label')} linked by {c('for')}, so the label is the accessible name and a click
            on it chooses the option.
          </li>
          <li>Role, checked state and disabled state come from the native input.</li>
          <li>Radios with the same {c('name')} are one group: choosing one turns the others off.</li>
          <li>The caption is linked to the input by {c('aria-describedby')}.</li>
          <li>The {c('RadioGroup')} is a {c('fieldset')} with a {c('legend')}, so a screen reader reads the name of the group before each option.</li>
          <li>The drawn circle and the icons are hidden from assistive technology.</li>
          <li>The focus ring shows only for the keyboard, with at least 3:1 of contrast.</li>
          <li>The border of the circle has at least 3:1 against the background. The label and the caption have at least 4.5:1.</li>
          <li>The row is 1.5rem high, the minimum size for a touch target.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <p>This is the behavior of a native group of radios, which the component keeps.</p>
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus into the group, to the chosen radio, or to the first one if none is chosen. The next Tab leaves the group.'],
            [c('↓ →'), 'Moves to the next radio and chooses it.'],
            [c('↑ ←'), 'Moves to the previous radio and chooses it.'],
            [c('Space'), 'Chooses the focused radio, when it is not chosen yet.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Use a group.</b> Put at least two radios in a {c('RadioGroup')}. It gives them the same {c('name')}.
          </li>
          <li>
            <b>Do not hide the label.</b> It must be visible. Without text, pass {c('aria-label')}, and only when the context
            already shows what the radio does.
          </li>
          <li>
            <b>Do not rely on the icon.</b> A leading icon is not announced. The label must say it all.
          </li>
          <li>
            <b>Validate the group.</b> One message, in the group. Do not put an error on a single radio.
          </li>
          <li>
            <b>Keep the spacing.</b> Leave room around the radio, so each target stays at 1.5rem and apart from the others.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Every radio has a visible label, clear without its icon, and the group has a legend.</li>
          <li>Tab enters the group once, the arrows move and choose, and the focus ring is visible.</li>
          <li>A screen reader says the legend, the label, the role “radio button”, the state, the position in the group and the caption.</li>
          <li>Zoom to 200% and reflow at 320 CSS px: the label is not clipped.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
