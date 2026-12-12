import { ArrowRight, Plus, Trash2 } from 'lucide-react'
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

        <DocsSubsection id="size-variants" title="Size variants">
          <p>
            The four sizes are the control scale of Breu, the same as the text field. Use {c('md')} unless there is a reason.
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
            [c('variant'), c("'primary' | 'secondary' | 'ghost' | 'danger'"), c("'secondary'"), 'How much attention the button asks for.'],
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
        <p>IconButton takes the same {c('variant')}, {c('size')}, {c('inactive')} and {c('loading')}, plus:</p>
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
