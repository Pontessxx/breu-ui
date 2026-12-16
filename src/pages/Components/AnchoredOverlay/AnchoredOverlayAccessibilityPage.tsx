import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AnchoredOverlayAccessibilityPage() {
  return (
    <ComponentPage
      name="AnchoredOverlay"
      slug="anchoredoverlay"
      description="AnchoredOverlay opens an Overlay relative to the anchor position"
      status="Experimental"
      source="src/components/molecules/AnchoredOverlay"
      storybookId="molecules-anchoredoverlay"
    >
      <p>
        AnchoredOverlay is the anchor and the surface that opens from it. It can be opened and moved through with the
        keyboard and with the mouse.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>The anchor gets {c('aria-haspopup')}, {c('aria-expanded')} and {c('aria-controls')}, through the props of {c('renderAnchor')}.</li>
          <li>The overlay has a {c('role')}, {c('dialog')} by default, and the name that you give it.</li>
          <li>When it opens, focus goes to the first element that Tab reaches inside it. If there is none, it goes to the overlay.</li>
          <li>The focus is trapped: Tab and Shift+Tab go around inside, and focus that leaves is brought back.</li>
          <li>Esc closes it and focus goes back to the anchor. A click outside closes it too.</li>
          <li>While it is measured, it is hidden, so it is never read or reached in the wrong place.</li>
        </ul>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          columns={['Key', 'Description']}
          rows={[
            ['Enter or Space', 'On the anchor, if it is a button: opens and closes.'],
            ['Arrow Down', 'On the anchor: opens it.'],
            ['Tab and Shift+Tab', 'Move between the controls inside. They go around: they do not leave the overlay.'],
            ['Esc', 'Closes it. Focus goes back to the anchor.'],
          ]}
        />
        <p>
          The arrow keys do not move between the items inside. Primer’s overlay does, with a focus zone. This was not built.
          For a list of actions, the ActionMenu has the arrow keys.
        </p>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li><b>Name the overlay</b> with {c('aria-label')}, or with {c('aria-labelledby')} that points to a visible title.</li>
          <li><b>Spread the anchor props</b> on the element that opens it. Without them it has no state and no keyboard.</li>
          <li><b>Put the content in a sensible order.</b> The overlay is at the end of the page in the DOM, but focus goes into it when it opens.</li>
          <li><b>Do not hide the controls of the overlay</b> when it is open. Nothing may cover them.</li>
          <li><b>The anchor and the controls inside must be at least 1.5rem (24px) high and wide.</b></li>
          <li><b>It must work at 200% of zoom and at 320px of width.</b> The overlay stays inside the window and scrolls if it has to.</li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The role is {c('dialog')} or {c('menu')}, and it has a name.</li>
          <li>On open, focus goes in. On close, it goes back to the anchor.</li>
          <li>There is a way to close with the keyboard.</li>
          <li>The anchor reaches and opens it with the keyboard alone.</li>
          <li>The anchor has {c('aria-expanded')} that follows the state.</li>
        </ul>
        <p>
          These behaviors were checked in a browser for opening, closing and focus. They were not tested with a screen reader.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
