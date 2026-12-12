import { Bold, Code as CodeIcon, Heart, Italic, Link, Pencil, Search } from 'lucide-react'
import { ActionBar } from '../../../components/molecules/ActionBar/ActionBar.tsx'
import { AnatomyDiagram } from '../../../components/molecules/AnatomyDiagram/AnatomyDiagram.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>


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
                <ActionBar aria-label="Message actions">
                  <ActionBar.IconButton icon={Search} aria-label="Search" />
                  <ActionBar.IconButton icon={Pencil} aria-label="Edit" />
                  <ActionBar.Divider />
                  <ActionBar.IconButton icon={Heart} aria-label="Favorite" />
                </ActionBar>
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
            All buttons in a bar show icons, or all show text. Mixing {c('ActionBar.IconButton')} and {c('ActionBar.Button')} makes
            the row uneven.
          </p>
          <DoDont
            do="Icons only, each with a tooltip that names the action."
            dont="Some buttons with icons and others with text."
            doSample={
              <ActionBar aria-label="Formatting">
                <ActionBar.IconButton icon={Bold} aria-label="Bold" />
                <ActionBar.IconButton icon={Italic} aria-label="Italic" />
                <ActionBar.IconButton icon={CodeIcon} aria-label="Code" />
                <ActionBar.IconButton icon={Link} aria-label="Link" />
              </ActionBar>
            }
            dontSample={
              <ActionBar aria-label="Formatting">
                <ActionBar.IconButton icon={Bold} aria-label="Bold" />
                <ActionBar.IconButton icon={Italic} aria-label="Italic" />
                <ActionBar.Button>Export</ActionBar.Button>
              </ActionBar>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="dividers" title="Dividers">
          <p>Put dividers only between groups. Never at the start or at the end of the bar.</p>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Button variants">
          <p>
            Icon buttons are ghost: no border until hover. Text buttons are secondary by default, and can be ghost or danger. Do not use a primary button in an action bar, because it competes with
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
