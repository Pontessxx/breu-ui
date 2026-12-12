import { ArrowRight, Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

// A linha de import do componente, como o leitor a escreve ao copiar o Button para o projeto dele.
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

        <DocsSubsection id="with-an-icon" title="With an icon">
          <p>
            An icon goes before the label, to help people recognize the action. It is decorative: the label always stays.
          </p>
          <CodeExample
            imports={["import { ArrowRight, Plus, Trash2 } from 'lucide-react'", BUTTON]}
            name="ButtonsWithIcon"
            code={`<Button variant="primary" icon={Plus}>New job</Button>
<Button icon={ArrowRight}>Continue</Button>
<Button variant="danger" icon={Trash2}>Delete job</Button>`}
          >
            <Button variant="primary" icon={Plus}>New job</Button>
            <Button icon={ArrowRight}>Continue</Button>
            <Button variant="danger" icon={Trash2}>Delete job</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="icon-only" title="Icon only">
          <p>
            With {c('iconOnly')}, the button shows only the icon. The text you pass becomes its accessible name, so it is still
            required.
          </p>
          <CodeExample
            imports={["import { Plus, Trash2 } from 'lucide-react'", BUTTON]}
            name="IconOnlyButtons"
            code={`<Button variant="ghost" icon={Trash2} iconOnly>Delete job</Button>
<Button variant="secondary" icon={Plus} iconOnly>New job</Button>`}
          >
            <Button variant="ghost" icon={Trash2} iconOnly>Delete job</Button>
            <Button variant="secondary" icon={Plus} iconOnly>New job</Button>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="loading" title="Loading">
          <p>
            While the action runs, set {c('loading')}. The button shows a spinner, ignores clicks and stays focusable. Use{' '}
            {c('loadingText')} to change the label, like “Saving…”.
          </p>
          <CodeExample
            imports={[BUTTON]}
            name="LoadingButtons"
            code={`<Button variant="primary" loading loadingText="Saving…">Save job</Button>
<Button loading>Export</Button>`}
          >
            <Button variant="primary" loading loadingText="Saving…">Save job</Button>
            <Button loading>Export</Button>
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
            [c('children'), c('string'), 'Required', 'The label. A verb and, if needed, the object: “Save job”.'],
            [c('variant'), c("'primary' | 'secondary' | 'ghost' | 'danger'"), c("'secondary'"), 'How much attention the button asks for.'],
            [c('size'), c("'sm' | 'md' | 'lg' | 'xl'"), c("'md'"), 'Height and text, from the control scale.'],
            [c('icon'), c('LucideIcon'), '–', 'An icon before the label. It is hidden from screen readers.'],
            [c('iconOnly'), c('boolean'), c('false'), 'Shows only the icon. The children become the accessible name.'],
            [c('loading'), c('boolean'), c('false'), 'Shows a spinner and ignores clicks. The button stays focusable.'],
            [c('loadingText'), c('string'), '–', 'The label while loading, like “Saving…”.'],
            [c('type'), c("'button' | 'submit' | 'reset'"), c("'button'"), 'Use submit only for the button that sends a form.'],
            [c('disabled'), c('boolean'), c('false'), 'Turns the button off. Avoid it.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
