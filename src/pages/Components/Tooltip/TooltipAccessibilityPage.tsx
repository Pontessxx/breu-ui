import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TooltipAccessibilityPage() {
  return (
    <ComponentPage
      name="Tooltip"
      slug="tooltip"
      description="Tooltips add additional context to interactive UI elements and appear on mouse hover or keyboard focus"
      status="Experimental"
      source="src/components/molecules/Tooltip"
      storybookId="molecules-tooltip"
    >
      <p>
        The content of a tooltip is easy to miss. It is not available on a touch screen, because it only shows while the
        element is pressed. It is not always available to screen reader users, for example in browse mode. If there is a
        more accessible way to give the information, use it. The main purpose of this component is to show the label of an
        icon button.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It shows with the mouse over the element and with keyboard focus. With the keyboard, only focus that comes from the keyboard shows it, not a click.</li>
          <li>It stays open while the mouse is over the element or over the tooltip, and while the element has focus.</li>
          <li>Esc closes it, and focus and the mouse stay where they are.</li>
          <li>The text is in the DOM, hidden, next to the element. A label is linked with {c('aria-labelledby')} and a description with {c('aria-describedby')}.</li>
          <li>The balloon that shows is hidden from assistive technology, so the text is not read twice.</li>
          <li>It has a border and text with a contrast of at least 4.5:1.</li>
          <li>It goes to a side where there is room, and never outside the window.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Tab', 'Focus on the element shows the tooltip. Focus out hides it.'],
            ['Esc', 'Hides the tooltip. Focus does not move.'],
          ]}
        />
        <p>The tooltip does not take focus, and has no keys of its own. It was not tested with a screen reader yet.</p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Reserve it for the label of an icon button.</b></li>
          <li><b>Never on a {c('div')}, {c('span')} or {c('p')}.</b></li>
          <li>
            <b>Never on a disabled element.</b> A disabled element cannot be reached with the keyboard. If you need it, use
            {' '}{c('aria-disabled="true"')} and disable the action by yourself.
          </li>
          <li><b>Only text.</b> The structure is not exposed in the name or the description.</li>
          <li><b>The label type is not for a control that already has visible text.</b> It would replace that text.</li>
          <li><b>A label must be short and say what the control does.</b> A description must be short and not essential.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The tooltip is only on interactive elements, and not on disabled ones.</li>
          <li>It shows next to the element on hover and on focus.</li>
          <li>It stays while the mouse is over the element or over it, and while the element has focus. It closes with Esc, and when the mouse or the focus leaves.</li>
          <li>With the label type, the element has {c('aria-labelledby')}. With the description type, {c('aria-describedby')}.</li>
          <li>The text has a contrast of at least 4.5:1, and it is readable at 200% of size and at 320px, with no sideways scroll.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
