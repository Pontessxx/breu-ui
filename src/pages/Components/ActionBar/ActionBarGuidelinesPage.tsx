import { Bold, Code as CodeIcon, Heart, Italic, Link, Pencil, Search } from 'lucide-react'
import { ActionBar } from '../../../components/molecules/ActionBar/ActionBar.tsx'
import { AnatomyDiagram } from '../../../components/molecules/AnatomyDiagram/AnatomyDiagram.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const icons = [
  { label: 'Bold', icon: Bold },
  { label: 'Italic', icon: Italic },
  { label: 'Code', icon: CodeIcon },
  { label: 'Link', icon: Link },
]

export function ActionBarGuidelinesPage() {
  return (
    <ComponentPage
      name="ActionBar"
      slug="actionbar"
      description="ActionBar is a horizontal row of icon buttons with optional dividers and an overflow menu"
      status="Experimental"
      source="src/components/molecules/ActionBar"
      storybookId="molecules-actionbar"
    >
      <p>
        Use an ActionBar for a short set of related actions that sit together, like text formatting or the actions of a
        message. It does not replace the main button of a page.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <AnatomyDiagram
          label="A bar has buttons, dividers between groups and, when space runs out, a button that opens the overflow menu."
          rows={[
            {
              left: 'Buttons',
              right: 'Divider',
              children: (
                <ActionBar
                  aria-label="Message actions"
                  items={[{ label: 'Search', icon: Search }, { label: 'Edit', icon: Pencil }, { divider: true }, { label: 'Favorite', icon: Heart }]}
                />
              ),
            },
          ]}
        />
        <ul>
          <li>
            <b>Buttons.</b> Ghost buttons, with an icon or a text label.
          </li>
          <li>
            <b>Divider.</b> Optional. Splits the buttons into groups.
          </li>
          <li>
            <b>Overflow button.</b> Appears only when some buttons do not fit.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="buttons" title="Buttons">
          <p>
            The bar holds buttons that trigger actions, and nothing else. A button can open a dialog or a menu, but a control
            that picks an option, like a segmented control, does not belong here.
          </p>
        </DocsSubsection>

        <DocsSubsection id="one-content-type" title="One type of content">
          <p>
            All buttons in a bar show icons, or all show text. Mixing them makes the row uneven, so the component takes a
            single {c('display')} for the whole bar.
          </p>
          <DoDont
            do="Icons only, each with a tooltip that names the action."
            dont="Some buttons with icons and others with text."
            doSample={<ActionBar aria-label="Formatting" items={icons} />}
            dontSample={
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <ActionBar aria-label="Icons" items={icons.slice(0, 2)} />
                <ActionBar aria-label="Text" display="text" items={[{ label: 'Export' }]} />
              </div>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="dividers" title="Dividers">
          <p>Put dividers only between groups. Never at the start or at the end of the bar.</p>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Button variants">
          <p>
            Buttons are ghost: no border until hover. Do not use a primary button in an action bar, because it competes with
            the main action of the page.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="states" title="States">
        <DocsSubsection id="button-states" title="Button states">
          <p>
            Buttons only trigger actions. They have hover, pressed and keyboard focus states. They have no selected state, no
            notification dot and no counter. If the user must pick and keep an option, use a segmented control.
          </p>
        </DocsSubsection>
        <DocsSubsection id="tooltips" title="Tooltips">
          <p>
            Hovering an icon button shows its label. Describe the action (“Bold”), not the current state (“Bold is on”).
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <p>An action bar can sit inline, next to other content, or take the full width of a container.</p>
        <DocsSubsection id="spacing" title="Spacing">
          <p>
            Inside a component with a border, leave at least 0.5rem around the bar. A hovered button shows a background, and it
            looks broken when it touches another element.
          </p>
        </DocsSubsection>
        <DocsSubsection id="overflow" title="Overflow">
          <p>
            The bar measures its container. When it is too narrow, the last buttons move to the “…” menu, in the same order.
            Put the most important actions first, so they are the last to collapse.
          </p>
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
