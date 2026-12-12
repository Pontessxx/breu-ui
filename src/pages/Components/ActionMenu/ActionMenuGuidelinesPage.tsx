import { Copy, Pencil } from 'lucide-react'
import type { ReactNode } from 'react'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../../components/molecules/ActionMenu/ActionMenu.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

/** Um menu de exemplo: espaço embaixo para a lista aberta caber. */
function Sample({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '10rem' }}>
      <ActionMenu>
        <ActionMenu.Button>Actions</ActionMenu.Button>
        <ActionMenu.Overlay>{children}</ActionMenu.Overlay>
      </ActionMenu>
    </div>
  )
}

const Icon = ({ children, icon: I }: { children: string; icon: typeof Pencil }) => (
  <ActionList.Item>
    <ActionList.LeadingVisual>
      <I />
    </ActionList.LeadingVisual>
    {children}
  </ActionList.Item>
)

export function ActionMenuGuidelinesPage() {
  return (
    <ComponentPage
      name="ActionMenu"
      slug="actionmenu"
      description="ActionMenu is a button that opens a list of actions"
      status="Experimental"
      source="src/components/molecules/ActionMenu"
      storybookId="molecules-actionmenu"
    >
      <p>
        Use an ActionMenu to gather secondary actions behind one button, when there is no room to show them all. The main
        action of a page stays a button on its own.
      </p>

      <DocsSection id="content" title="Content">
        <DocsSubsection id="actions-only" title="Actions only">
          <p>
            Focus stays on the items, so a menu holds actions and nothing else: no field, no checkbox, no filter. To choose
            from a long or searchable list, use a Select or an Autocomplete.
          </p>
        </DocsSubsection>

        <DocsSubsection id="labels" title="Labels">
          <p>
            Start each item with a verb: “Duplicate”, “Export to CSV”. The button text names the group of actions, like
            “Actions” or “More”, not one of them.
          </p>
        </DocsSubsection>

        <DocsSubsection id="icons" title="Icons">
          <p>All items have a leading visual, or none does. A mix makes the labels misalign.</p>
          <DoDont
            do="Icons on every item."
            dont="An icon on some items only."
            doSample={
              <Sample>
                <Icon icon={Pencil}>Edit</Icon>
                <Icon icon={Copy}>Duplicate</Icon>
              </Sample>
            }
            dontSample={
              <Sample>
                <Icon icon={Pencil}>Edit</Icon>
                <ActionList.Item>Duplicate</ActionList.Item>
              </Sample>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="destructive" title="Destructive items">
          <p>
            Mark an action that destroys data with {c('variant="danger"')}, put it last and separate it with a divider. Ask the user to confirm before it runs.
          </p>
          <DoDont
            do="The destructive action is red and last."
            dont="A destructive action in the middle, looking like the others."
            doSample={
              <Sample>
                <ActionList.Item>Edit</ActionList.Item>
                <ActionList.Item>Duplicate</ActionList.Item>
                <ActionList.Divider />
                <ActionList.Item variant="danger">Delete</ActionList.Item>
              </Sample>
            }
            dontSample={
              <Sample>
                <ActionList.Item>Edit</ActionList.Item>
                <ActionList.Item>Delete</ActionList.Item>
                <ActionList.Item>Duplicate</ActionList.Item>
              </Sample>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled items">
          <p>
            Prefer to leave out an action that is never available. Use {c('disabled')} when it is only unavailable now, and
            say why nearby. If no item is available, do not show the menu.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <p>
          The list opens below the button and is at least as wide as it. It keeps its content on one line and scrolls when it
          is taller than 18rem. Keep the menu short: more than about seven items is a sign to split it.
        </p>
      </DocsSection>

      <DocsSection id="when-to-use" title="When to use it">
        <ul>
          <li>Several related actions that share one entry point.</li>
          <li>A row in a table or a card, with actions that would crowd the row.</li>
        </ul>
        <p>
          For two or three actions, show buttons. For a choice that stays selected, use a Select or a Segmented control. For a
          row of icon buttons that collapses when it runs out of space, use the <b>ActionBar</b>.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
