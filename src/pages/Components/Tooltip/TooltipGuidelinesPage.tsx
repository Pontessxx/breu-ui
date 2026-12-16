import { Pencil } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { Tooltip } from '../../../components/molecules/Tooltip/Tooltip.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TooltipGuidelinesPage() {
  return (
    <ComponentPage
      name="Tooltip"
      slug="tooltip"
      description="Tooltips add additional context to interactive UI elements and appear on mouse hover or keyboard focus"
      status="Experimental"
      source="src/components/molecules/Tooltip"
      storybookId="molecules-tooltip"
    >
      <DocsSection id="best-practices" title="Best practices">
        <ul>
          <li>
            <b>Reserve it for the label of an icon button.</b> That is what it is for: to show on the screen the name that the
            button already has for a screen reader.
          </li>
          <li><b>Keep the text minimal.</b> A word or two.</li>
          <li>
            <b>Never on something that is not interactive:</b> a {c('div')}, a {c('span')}, a {c('p')}. A keyboard cannot
            reach it, and a screen reader does not announce it.
          </li>
        </ul>
        <DoDont
          do="Use a tooltip on an icon button, to say what it does."
          dont="Do not put a tooltip on a plain text, or with long text."
          doSample={
            <Tooltip text="Edit job" type="label">
              <IconButton icon={Pencil} aria-label="Edit job" />
            </Tooltip>
          }
          dontSample={<span>A long text that someone wanted to explain with a tooltip</span>}
        />
      </DocsSection>

      <DocsSection id="label-or-description" title="Label or description">
        <DocsSubsection id="label" title="As a label">
          <p>
            An icon button has a label that is hidden, in {c('aria-label')}. To show that label, use {c('type="label"')}. It
            becomes the name of the element, with {c('aria-labelledby')}. Only on elements that have no text of their own:
            when the element has visible text, the tooltip would replace it for a screen reader.
          </p>
        </DocsSubsection>
        <DocsSubsection id="description" title="As a description">
          <p>
            {c('type="description"')} adds to the label of the control, with {c('aria-describedby')}, and is read after it.
            Keep it short. It can go on an icon button with a hidden label, to add context, and on a button with a visible
            label, to add context.
          </p>
          <DoDont
            do="Add context that helps, and that is not essential."
            dont="Do not repeat the text of the button."
            doSample={
              <Tooltip text="Moves the job to Archived" delay="short">
                <Button>Archive</Button>
              </Tooltip>
            }
            dontSample={
              <Tooltip text="Archive" delay="short">
                <Button>Archive</Button>
              </Tooltip>
            }
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="alternatives" title="Before you use a tooltip">
        <p>
          A tooltip is hidden, and gives little or no sign that it exists. It does not work on a touch screen (it only shows
          while pressed) and not always for screen readers. Ask first:
        </p>
        <DocsTable
          columns={['Question', 'Instead of a tooltip']}
          rows={[
            ['Is the information essential?', 'Show it all the time, in the page.'],
            ['Does it repeat what is already on the screen?', 'Remove it.'],
            ['Is it too long for a tooltip?', 'Use a Dialog or a Popover.'],
            ['Is it extra content that may be shown or hidden?', 'Use a disclosure: a button that shows and hides it.'],
            ['Could the interface be clearer?', 'Change the label, or the layout.'],
          ]}
        />
        <p>
          A tooltip can only be on an interactive element: a button or a link. An element that can be focused but has no action
          is not enough.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
