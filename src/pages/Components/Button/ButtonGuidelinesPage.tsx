import { Plus } from 'lucide-react'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { AnatomyDiagram } from '../../../components/molecules/AnatomyDiagram/AnatomyDiagram.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

function Group({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>{children}</div>
}

export function ButtonGuidelinesPage() {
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
        Most buttons in a Breu product are secondary. Use a primary for the one action that matters most, and a danger for
        what destroys data.
      </p>

      <DocsSection id="anatomy" title="Anatomy">
        <AnatomyDiagram
          label="A button has a label and, optionally, an icon before it."
          rows={[
            { right: 'Label', children: <Button variant="primary">Save job</Button> },
            { left: 'Icon', right: 'Label', children: <Button variant="primary" leadingVisual={Plus}>New job</Button> },
          ]}
        />
        <ul>
          <li>
            <b>Label.</b> Says what the action does.
          </li>
          <li>
            <b>Icon.</b> Optional, before the label. It is decorative.
          </li>
          <li>
            <b>Spinner.</b> Takes the place of the icon while the button is loading.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="primary" title="Primary variant">
          <p>
            Use one primary button per page or section. When several actions look equally important, none of them is. Pair the
            primary with a secondary.
          </p>
          <DoDont
            do="One primary and a secondary, for the next best action."
            dont="Two primary buttons together. They fight for attention."
            doSample={
              <Group>
                <Button variant="primary">Save job</Button>
                <Button>Cancel</Button>
              </Group>
            }
            dontSample={
              <Group>
                <Button variant="primary">Save job</Button>
                <Button variant="primary">Save and add another</Button>
              </Group>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="labels" title="Labels">
          <ul>
            <li>Start with a verb, and add the object when it is not obvious: “Save job”, not “OK”.</li>
            <li>Use sentence case, not all caps.</li>
            <li>Keep the label on one line. If it does not fit, shorten it.</li>
          </ul>
          <DoDont
            do="A verb and the thing it acts on."
            dont="A vague label that does not say what happens."
            doSample={<Button variant="primary">Save job</Button>}
            dontSample={<Button variant="primary">OK</Button>}
          />
        </DocsSubsection>

        <DocsSubsection id="placement" title="Placement">
          <p>
            In a form, the submit button goes at the bottom left and cancel to its right. In a dialog, submit goes at the
            bottom right and cancel to its left. See the <Link inline to="/patterns/saving">Saving</Link> pattern.
          </p>
        </DocsSubsection>

        <DocsSubsection id="colors" title="Colors">
          <p>
            Use {c('color')} when the color helps to read the action, like green to approve, and keep the same color for the same
            kind of action everywhere. The color only adds to the label: the text or the {c('aria-label')} must still say what
            happens. Any color is allowed, so check the contrast: text needs 4.5:1 and an icon 3:1 against its background, in
            both themes. See the <Link inline to="/foundations/colors">Colors</Link> page for what each color is for.
          </p>
        </DocsSubsection>

        <DocsSubsection id="danger" title="Danger variant">
          <p>
            Use danger for an action that destroys data. Ask for confirmation before it runs, unless it can be undone. The
            label names the action: “Delete account”, not “Yes”. See the <Link inline to="/scenario-patterns/delete">Delete</Link>{' '}
            scenario.
          </p>
        </DocsSubsection>

        <DocsSubsection id="sizes" title="Sizes">
          <p>
            Use {c('md')} by default. Use {c('sm')} in tables and toolbars, and {c('lg')} for the main action of a page. Do not mix
            sizes in a group of buttons.
          </p>
        </DocsSubsection>

        <DocsSubsection id="icons" title="Icons">
          <p>
            Prefer a visible label. Use an {c('IconButton')} only when the icon is well known and there is no room, like a trash can
            in a table row. It has no visible label to help, so its {c('aria-label')} must be clear.
          </p>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled buttons">
          <p>
            Avoid {c('disabled')}. A disabled button leaves the tab order and its low contrast is hard to read. Keep it enabled
            and, when the action cannot run, say why after the person tries. For a button that is working, use {c('loading')}.
          </p>
          <DoDont
            do="Leave it enabled and show what is missing."
            dont="Disable the button until the form is valid."
            doSample={<Button variant="primary">Save job</Button>}
            dontSample={<Button variant="primary" disabled>Save job</Button>}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
