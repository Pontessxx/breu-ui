import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function OverlayGuidelinesPage() {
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
        Primer has no guidelines page for Overlay, because it is not meant to be used alone. This page is Breu’s guide to
        choosing between the overlays.
      </p>

      <DocsSection id="choosing" title="Choosing an overlay">
        <DocsTable
          columns={['If the surface…', 'Use']}
          rows={[
            ['Takes over the page, and the page waits until it is closed', c('Dialog')],
            ['Asks to confirm something that is important or cannot be undone', c('ConfirmationDialog')],
            ['Opens next to an element, with content to choose or fill in', c('AnchoredOverlay')],
            ['Opens next to an element, with a list of actions', c('ActionMenu')],
            ['Points at an element to explain it, and the page stays usable', c('Popover')],
            ['Names or describes a control, on hover or focus', c('Tooltip')],
          ]}
        />
      </DocsSection>

      <DocsSection id="elevation" title="Elevation">
        <p>
          Breu does not use shadows. A floating surface is separated from the page by its border and its raised background.
          A surface that takes over the page also dims it, with the scrim color.
        </p>
        <DocsTable
          columns={['Layer', 'What', 'z-index']}
          rows={[
            ['Header', 'The bar at the top of the page', c('40')],
            ['Backdrop', 'The scrim and the Dialog', c('50')],
            ['Floating surface', 'Overlay, AnchoredOverlay and Popover', c('60')],
            ['Tooltip', 'Above everything', c('70')],
          ]}
        />
      </DocsSection>

      <DocsSection id="when-to-use-overlay" title="When to use Overlay itself">
        <p>
          Only when you are building a new kind of floating surface. In every other case, a component that is made from it
          already does the job, and does it with the right role, the right focus and the right size.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
