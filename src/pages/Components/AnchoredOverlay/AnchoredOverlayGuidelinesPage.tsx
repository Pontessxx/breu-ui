import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function AnchoredOverlayGuidelinesPage() {
  return (
    <ComponentPage
      name="AnchoredOverlay"
      slug="anchoredoverlay"
      description="AnchoredOverlay opens an Overlay relative to the anchor position"
      status="Experimental"
      source="src/components/molecules/AnchoredOverlay"
      storybookId="molecules-anchoredoverlay"
    >
      <p>Primer has no guidelines page for AnchoredOverlay. This is Breu’s guide.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsTable
          columns={['Part', 'Description']}
          rows={[
            ['Anchor', 'The element that opens the overlay, and that the overlay points at. Usually a button.'],
            ['Overlay', 'The floating surface. It has a border, a raised background and a radius, and no shadow.'],
            ['Content', 'What you put inside: a form, a list, a short text with a button.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>Use it for content that is short and has a single purpose: a few fields, a choice, a short explanation.</li>
          <li>Give the anchor a clear label that says what opens. “Filter” is better than an icon with no text.</li>
          <li>Keep a way to close inside the content when the person has to decide something, like a Close or a Cancel.</li>
          <li>Do not put a whole page in an overlay. If it needs a lot of space, or its own navigation, use a page.</li>
        </ul>

        <DocsSubsection id="which" title="AnchoredOverlay or something else">
          <DocsTable
            columns={['If…', 'Use']}
            rows={[
              ['The content is a list of actions', c('ActionMenu')],
              ['The content is one choice from a list, in a form', c('Select')],
              ['The person has to stop and decide, and the page waits', c('Dialog')],
              ['It only explains an element, and the page stays usable', c('Popover')],
              ['The content is a form or a choice that comes next to an element', c('AnchoredOverlay')],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="positioning" title="Positioning">
        <ul>
          <li>The default is below the anchor, aligned to its start. It is the most predictable place for a person to look.</li>
          <li>The overlay flips to the opposite side when there is no room, and is pushed back inside the window at the other axis. You do not need to handle it.</li>
          <li>Avoid {c('inside-*')} sides, except for a surface that covers part of its anchor, like a preview on top of a card.</li>
          <li>On a very narrow screen, a surface next to an element is hard to use. Keep it small, or choose a Dialog as a bottom sheet.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
