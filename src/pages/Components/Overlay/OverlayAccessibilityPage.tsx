import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function OverlayAccessibilityPage() {
  return (
    <ComponentPage
      name="Overlay"
      slug="overlay"
      description="Overlay components codify design patterns related to floating surfaces such as dialogs and menus"
      status="Experimental"
      source="src/components/molecules/Overlay"
      storybookId="molecules-overlay"
    >
      <p>
        Overlay is the base of the surfaces that float. What follows is what it already does, and what the component that uses
        it has to do.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>When it opens, focus goes to {c('initialFocusRef')}, or to the first element that Tab reaches. If there is none, it goes to the Overlay.</li>
          <li>Esc calls {c('onEscape')}, and focus goes back to the element that opened it, or to {c('returnFocusRef')}.</li>
          <li>Only the top layer answers to Esc and to a click outside, so closing one layer does not close the one under it.</li>
          <li>With {c('trapFocus')}, Tab and Shift+Tab never leave the surface, and focus that is sent outside is brought back.</li>
          <li>A surface that is hidden (visibility hidden) is not reached by focus and is not read.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Give it a name.</b> {c('aria-label')} should describe the purpose of the surface. It may repeat a heading. If
            there is a visible title, use {c('aria-labelledby')}.
          </li>
          <li>
            <b>Give it a role.</b> Most of the time {c('dialog')}. Use {c('menu')} when it holds a list of actions, like the
            menu of a desktop application.
          </li>
          <li>
            <b>Give the control that opens it {c('aria-haspopup')}</b>, and {c('aria-expanded')} for its state. The
            AnchoredOverlay does this for you.
          </li>
          <li>
            <b>Have a way to close with the keyboard:</b> Esc, a button, or both.
          </li>
          <li>
            <b>Related items in one surface.</b> The things in an Overlay should have a similar purpose.
          </li>
          <li>
            <b>It must work at 200% of zoom and at 320px of width,</b> without being clipped and without scrolling sideways.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>The surface has a role of {c('dialog')} or {c('menu')}, and an accessible name.</li>
          <li>On open, focus goes to a control that makes sense. On close, it goes back to the one that opened it.</li>
          <li>There is at least one way to close with the keyboard.</li>
          <li>The control that opens it can be reached and activated with the keyboard alone.</li>
          <li>When it is open, no control of the page is hidden or covered in a way that makes it impossible to reach.</li>
        </ul>
        <p>These behaviors were not tested with a screen reader yet.</p>
      </DocsSection>
    </ComponentPage>
  )
}
