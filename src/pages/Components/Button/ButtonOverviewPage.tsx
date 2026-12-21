import { ArrowRight, Check, Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { IconButton } from '../../../components/atoms/IconButton/IconButton.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

// A linha de import do componente, como o leitor a escreve ao copiar o Button para o projeto dele.
const ICON_BUTTON = "import { IconButton } from './components/atoms/IconButton/IconButton.tsx'"
const BUTTON = "import { Button } from './components/atoms/Button/Button.tsx'"

export function ButtonOverviewPage() {
  return (
    <ComponentPage
      name="Button"
      slug="button"
      description="Button starts an action on a page or in a form"
      status="Ready"
      source="src/components/atoms/Button"
      storybookId="atoms-button"
    >
      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The default is the secondary variant. Pass the label as the child, as text. The button is a native{' '}
            {c('<button>')} and its type is {c('button')}, so it never sends a form by accident.
          </p>
          <CodeExample code={`<Button>Cancel</Button>`} imports={[BUTTON]} name="DefaultButton">
            <Button>Cancel</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="style-variants" title="Style variants">
          <p>The variant sets how much attention the button asks for.</p>
          <CodeExample
            imports={[BUTTON]}
            name="ButtonVariants"
            code={`<Button variant="primary">Save job</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">Skip</Button>
<Button variant="danger">Delete job</Button>`}
          >
            <ShowcaseItem title="primary" caption="The main action. Use it once per page or section.">
              <Button variant="primary">Save job</Button>
            </ShowcaseItem>
            <ShowcaseItem title="secondary" caption="Most buttons. It goes well with a primary.">
              <Button variant="secondary">Cancel</Button>
            </ShowcaseItem>
            <ShowcaseItem title="ghost" caption="No border. For toolbars and compact lists.">
              <Button variant="ghost">Skip</Button>
            </ShowcaseItem>
            <ShowcaseItem title="danger" caption="An action that destroys data. Ask to confirm.">
              <Button variant="danger">Delete job</Button>
            </ShowcaseItem>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="colors" title="Colors">
          <p>
            {c('color')} takes any Breu color, by its name without {c('--color-')}. The variant keeps the shape: {c('primary')}{' '}
            fills the background, {c('secondary')} colors the border and the label, {c('ghost')} colors the label. On a filled
            button the label uses the base color on a {c('-subtle')} background, like {c('info')} on {c('info-subtle')}, then the matching {c('on-')} color when there is one, like {c('on-accent')}, and the page background
            otherwise. {c('iconColor')} changes only the icon.
          </p>
          <CodeExample
            imports={["import { Check } from 'lucide-react'", BUTTON]}
            name="ButtonColors"
            code={`<Button variant="primary" color="accent">Invest</Button>
<Button variant="secondary" color="violet">Tag</Button>
<Button variant="ghost" color="success" leadingVisual={Check}>Approve</Button>
<Button leadingVisual={Check} iconColor="success">Approve</Button>`}
          >
            <Button variant="primary" color="accent">Invest</Button>
            <Button variant="secondary" color="violet">Tag</Button>
            <Button variant="ghost" color="success" leadingVisual={Check}>Approve</Button>
            <Button leadingVisual={Check} iconColor="success">Approve</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size-variants" title="Size variants">
          <p>
            The four sizes are the control scale of Breu, the same as the text field. Use {c('md')} unless there is a reason.
          </p>
          <p>
            On a phone, below 48rem, a button keeps the size it is drawn at, and its touch area grows to 2.75rem with an area you
            do not see, so a finger can reach it. The area is only as large as the button needs: an {c('xl')} button already
            has it. A button with an icon only grows sideways too. When buttons sit next to each other with little space,
            the grown area of one can cover the edge of its neighbor, but a touch in the middle of a button is always its own.
          </p>
          <CodeExample
            imports={[BUTTON]}
            name="ButtonSizes"
            code={`<Button variant="primary" size="sm">Invest</Button>
<Button variant="primary" size="md">Invest</Button>
<Button variant="primary" size="lg">Invest</Button>
<Button variant="primary" size="xl">Invest</Button>`}
          >
            <ShowcaseItem title="sm" caption="Tables and toolbars.">
              <Button variant="primary" size="sm">Invest</Button>
            </ShowcaseItem>
            <ShowcaseItem title="md" caption="The form default.">
              <Button variant="primary" size="md">Invest</Button>
            </ShowcaseItem>
            <ShowcaseItem title="lg" caption="The main action of a page.">
              <Button variant="primary" size="lg">Invest</Button>
            </ShowcaseItem>
            <ShowcaseItem title="xl" caption="Hero and brand pages.">
              <Button variant="primary" size="xl">Invest</Button>
            </ShowcaseItem>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="with-visuals" title="With an icon">
          <p>
            {c('leadingVisual')} puts an icon before the label and {c('trailingVisual')} after it, to help people recognize the
            action. Both are decorative: the label always stays.
          </p>
          <CodeExample
            imports={["import { ArrowRight, Plus, Trash2 } from 'lucide-react'", BUTTON]}
            name="ButtonsWithVisuals"
            code={`<Button variant="primary" leadingVisual={Plus}>New job</Button>
<Button trailingVisual={ArrowRight}>Continue</Button>
<Button variant="danger" leadingVisual={Trash2}>Delete job</Button>`}
          >
            <Button variant="primary" leadingVisual={Plus}>New job</Button>
            <Button trailingVisual={ArrowRight}>Continue</Button>
            <Button variant="danger" leadingVisual={Trash2}>Delete job</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="icon-button" title="Icon only">
          <p>
            For a button with no text, use {c('IconButton')}. It takes an {c('icon')} and a required {c('aria-label')}, which
            is its accessible name and its tooltip. It has the same variants and sizes as Button.
          </p>
          <CodeExample
            imports={["import { Plus, Trash2 } from 'lucide-react'", ICON_BUTTON]}
            name="IconButtons"
            code={`<IconButton variant="ghost" icon={Trash2} aria-label="Delete job" />
<IconButton icon={Plus} aria-label="New job" />`}
          >
            <IconButton variant="ghost" icon={Trash2} aria-label="Delete job" />
            <IconButton icon={Plus} aria-label="New job" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="loading" title="Loading">
          <p>
            While the action runs, set {c('loading')}. The spinner takes the place of the icon, the button ignores clicks and
            stays focusable. Use {c('loadingAnnouncement')} to tell screen readers what is happening, like “Saving job”.
          </p>
          <CodeExample
            imports={[BUTTON]}
            name="LoadingButtons"
            code={`<Button variant="primary" loading loadingAnnouncement="Saving job">Save job</Button>
<Button loading>Export</Button>`}
          >
            <Button variant="primary" loading loadingAnnouncement="Saving job">Save job</Button>
            <Button loading>Export</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="inactive" title="Inactive">
          <p>
            {c('inactive')} looks disabled, but the button stays focusable and still takes clicks. Use it when a system error
            makes the action unavailable, like an outage, and explain why when the person clicks. See the guidelines.
          </p>
          <CodeExample imports={[BUTTON]} name="InactiveButton" code={`<Button inactive>Export</Button>`}>
            <Button inactive>Export</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="block" title="Block">
          <p>{c('block')} makes the button fill the width of its container.</p>
          <CodeExample imports={[BUTTON]} name="BlockButton" code={`<Button block variant="primary">Save job</Button>`} layout="column">
            <Button block variant="primary">Save job</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="disabled" title="Disabled">
          <p>
            {c('disabled')} turns the button off for good. Avoid it: a disabled button cannot be reached with the keyboard and
            does not say why. See the guidelines.
          </p>
          <CodeExample
            imports={[BUTTON]}
            name="DisabledButtons"
            code={`<Button variant="primary" disabled>Save job</Button>
<Button disabled>Cancel</Button>`}
          >
            <Button variant="primary" disabled>Save job</Button>
            <Button disabled>Cancel</Button>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <p>The button also takes every attribute of a native button, like {c('onClick')}, {c('form')} and {c('aria-label')}.</p>
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('children'), c('ReactNode'), 'Required', 'The label. A verb and, if needed, the object: “Save job”.'],
            [
              c('variant'),
              c('ButtonVariant'),
              c("'secondary'"),
              <>
                The shape: {c("'primary'")} (filled), {c("'secondary'")} (with a border), {c("'ghost'")} (no background) or{' '}
                {c("'danger'")} (filled in red).
              </>,
            ],
            [
              c('color'),
              c('ColorToken'),
              '–',
              <>
                Any Breu color, like {c("'success'")} or {c("'chart-1'")}. It fills {c("'primary'")}, colors the border and the
                label of {c("'secondary'")} and the label of {c("'ghost'")}. {c("'danger'")} ignores it.
              </>,
            ],
            [c('iconColor'), c('ColorToken'), '–', 'Any Breu color, for the icon only. It wins over the color the variant gives.'],
            [c('size'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Height and text, from the control scale.'],
            [c('leadingVisual'), c('LucideIcon'), '–', 'An icon before the label. It is hidden from screen readers.'],
            [c('trailingVisual'), c('LucideIcon'), '–', 'An icon after the label. It is hidden from screen readers.'],
            [c('inactive'), c('boolean'), c('false'), 'Looks disabled but stays focusable and takes clicks.'],
            [c('loading'), c('boolean'), c('false'), 'Shows a spinner and ignores clicks. The button stays focusable.'],
            [c('loadingAnnouncement'), c('string'), '–', 'What screen readers hear while loading, like “Saving job”.'],
            [c('block'), c('boolean'), c('false'), 'Fills the width of the container.'],
            [c('type'), c("'button' | 'submit' | 'reset'"), c("'button'"), 'Use submit only for the button that sends a form.'],
            [c('disabled'), c('boolean'), c('false'), 'Turns the button off. Avoid it.'],
          ]}
        />
        <p>IconButton takes the same {c('variant')}, {c('color')}, {c('iconColor')}, {c('size')}, {c('inactive')} and {c('loading')}, plus:</p>
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('icon'), c('LucideIcon'), 'Required', 'The icon, centered in the button.'],
            [c('aria-label'), c('string'), 'Required', 'The accessible name and the tooltip: “Delete job”.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
