import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ButtonAccessibilityPage() {
  return (
    <ComponentPage
      name="Button"
      slug="button"
      description="Button starts an action on a page or in a form"
      status="Ready"
      source="src/components/atoms/Button"
      storybookId="atoms-button"
    >
      <p>
        The label should be short and say what the action does. An icon next to it is decorative, so screen readers skip it
        and read only the label.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The button is a native {c('<button>')}. Keyboard, focus and screen reader behavior come from the browser.</li>
          <li>The children are the accessible name. An {c('IconButton')} has no text, so its {c('aria-label')} is required.</li>
          <li>The default type is {c('button')}, so a button inside a form does not send it by accident.</li>
          <li>
            With {c('loading')}, the button gets {c('aria-busy="true"')}, shows a spinner named with the label, ignores clicks
            and stays focusable. It does not use {c('disabled')}.
          </li>
          <li>
            With {c('disabled')}, the button is a native disabled button: it leaves the tab order and does not receive
            clicks.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Action']}
          rows={[
            [c('Tab'), 'Moves focus to the button. The focus ring is teal and always visible.'],
            [c('Enter'), 'Activates the button.'],
            [c('Space'), 'Activates the button.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="target-size" title="Target size">
        <p>
          The {c('sm')} button is 1.5rem (24px) tall, the minimum of WCAG 2.2 level AA. On small screens, {c('sm')}, {c('md')} and{' '}
          {c('lg')} grow to 2.75rem, so a finger can reach them. An IconButton is as wide as it is tall.
        </p>
      </DocsSection>

      <DocsSection id="color" title="Do not rely on color">
        <p>
          The primary, danger and ghost variants differ in color, but the label must carry the meaning. A danger button says
          “Delete account”, not just “Confirm”.
        </p>
      </DocsSection>

      <DocsSection id="do-not-disable" title="Do not disable buttons">
        <p>
          A disabled button cannot be reached with the keyboard, so people who use it never learn that it exists or why it is
          off. Keep the button enabled and explain the problem when it is pressed. See the{' '}
          <Link inline to="/patterns/saving">Saving</Link> pattern.
        </p>
      </DocsSection>

      <DocsSection id="loading-state" title="Loading state">
        <p>
          Do not remove the button from the page while it loads, and do not disable it, because that would drop the focus. The
          {' '}{c('loading')} prop keeps the button in place.
        </p>
        <p>
          The button does not announce the result by itself. Pair it with a live region that is always on the page, like a{' '}
          {c('role="status"')} element, and write the message there while the action runs, like “Saving job”. If the action
          fails, move focus to the error. See the <Link inline to="/patterns/loading">Loading</Link> pattern.
        </p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <DocsSubsection id="menu-buttons" title="Buttons that open a menu">
          <p>
            A button that opens a menu needs {c('aria-haspopup')} and {c('aria-expanded')}. The {c('ActionMenu')} already does this.
            If you build your own, add them.
          </p>
        </DocsSubsection>
        <DocsSubsection id="label-changes" title="Labels that change">
          <p>
            When the label changes after a click, like “Follow” to “Following”, announce the new state in a live region, so
            the change is not only visual.
          </p>
        </DocsSubsection>
        <DocsSubsection id="aria-label" title="Custom aria-label">
          <p>
            If you add an {c('aria-label')}, it must contain the visible label, so people who use voice control can say what
            they see.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Press Tab: focus reaches the button and the ring is visible.</li>
          <li>Press Enter and Space: the action runs.</li>
          <li>With a screen reader, the button is announced with its label and the role “button”.</li>
          <li>An IconButton is announced with a name that makes sense out of context.</li>
          <li>While loading, the button keeps focus and the result is announced.</li>
          <li>The button is at least 1.5rem tall, and 2.75rem on a small screen.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
