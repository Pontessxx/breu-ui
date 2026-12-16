import { Bell, Heart, Trash2 } from 'lucide-react'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function IconButtonGuidelinesPage() {
  return (
    <ComponentPage
      name="IconButton"
      slug="iconbutton"
      description="IconButton is used for buttons that show an icon in place of a text label"
      status="Ready"
      source="src/components/atoms/IconButton"
      storybookId="atoms-iconbutton"
    >
      <p>
        Use an IconButton when the purpose of the button is clear from the icon alone, like a trash can or a bell. When it is
        not, use a <Link inline to="/components/button">Button</Link> with a visible label.
      </p>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="recognizable" title="Be sure the icon is recognizable">
          <p>
            Ask whether the purpose is still clear without a label, for the people who use the screen and in its context. An
            icon that is clear in one product can mean nothing in another.
          </p>
          <DoDont
            do="A familiar icon with a label that names the action."
            dont="An abstract icon that needs a guess."
            doSample={<IconButton icon={Trash2} aria-label="Delete job" />}
            dontSample={<IconButton icon={Heart} aria-label="Delete job" />}
          />
        </DocsSubsection>

        <DocsSubsection id="label" title="Name the action">
          <p>
            The {c('aria-label')} describes what the button does, as a verb: “Delete job”, “Mark as read”. It is also the
            tooltip, so people who see the icon can read it on hover and on focus. Do not describe the icon (“Trash can”).
          </p>
        </DocsSubsection>

        <DocsSubsection id="one-meaning" title="One icon, one meaning">
          <p>
            Do not rely on the variant to tell two buttons apart. Two icon buttons that differ only in color look the same to
            a screen reader and to people who cannot see the difference. Use a different icon for each action.
          </p>
          <DoDont
            do="A different icon for each action."
            dont="The same icon, told apart only by the color."
            doSample={
              <>
                <IconButton icon={Bell} aria-label="Notifications" />
                <IconButton variant="danger" icon={Trash2} aria-label="Delete job" />
              </>
            }
            dontSample={
              <>
                <IconButton icon={Trash2} aria-label="Archive job" />
                <IconButton variant="danger" icon={Trash2} aria-label="Delete job" />
              </>
            }
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="options" title="Options">
        <p>
          An IconButton has the same sizes and variants as the Button. The{' '}
          <Link inline to="/components/button/guidelines">Button guidelines</Link> say when to use each one: one primary per page, danger
          only for what destroys data, and {c('ghost')} for toolbars and rows.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
