import { GitBranch } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { IssueLabelToken } from '../../../components/atoms/Token/IssueLabelToken.tsx'
import { Token } from '../../../components/atoms/Token/Token.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Token } from './components/atoms/Token/Token.tsx'"
const LABEL = "import { IssueLabelToken } from './components/atoms/Token/IssueLabelToken.tsx'"
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const
const ALL = ['Remote', 'Senior', 'React']

function RemovableDemo() {
  const [tokens, setTokens] = useState(ALL)
  return (
    <div style={row}>
      {tokens.map((text) => (
        <Token key={text} text={text} size="lg" onRemove={() => setTokens((list) => list.filter((item) => item !== text))} />
      ))}
      {tokens.length < ALL.length && <Button size="sm" onClick={() => setTokens(ALL)}>Restore</Button>}
    </div>
  )
}

function SelectableDemo() {
  const [selected, setSelected] = useState(false)
  return <Token as="button" text="Remote" isSelected={selected} onClick={() => setSelected(!selected)} />
}

export function TokenOverviewPage() {
  return (
    <ComponentPage
      name="Token"
      slug="token"
      description="Token is a compact representation of an object, typically used to show a collection of related metadata"
      status="Experimental"
      source="src/components/atoms/Token"
      storybookId="atoms-token"
    >
      <p>
        A token stands for an object: a label, a person, a chosen value. It can only inform, act as a link or a button, and
        be removed. For a field where people type several values, use {c('TextInputWithTokens')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample imports={[IMPORT]} name="DefaultToken" code={`<Token text="token" />`}>
            <Token text="token" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="remove" title="Removable">
          <p>
            With {c('onRemove')} there is a × button. You take the token out of your list.
          </p>
          <CodeExample imports={[IMPORT]} name="RemovableToken" code={`<Token text="Remote" onRemove={() => remove('Remote')} />`}>
            <RemovableDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="interactive" title="Interactive">
          <p>
            {c('as')} makes it a button or a link. Then, with {c('onRemove')}, it is removed with Backspace or Delete while it
            has focus, and the × is for the mouse.
          </p>
          <CodeExample imports={[IMPORT]} name="InteractiveToken" code={`<Token as="button" text="Remote" isSelected={selected} onClick={toggle} />
<Token as="a" href="/jobs?tag=react" text="React" />`}>
            <div style={row}>
              <SelectableDemo />
              <Token as="a" href="#interactive" text="React" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <p>Use one size in a group.</p>
          <CodeExample imports={[IMPORT]} name="TokenSizes" code={`<Token size="sm" text="sm" />
<Token size="md" text="md" />
<Token size="lg" text="lg" />
<Token size="xl" text="xl" />`}>
            <div style={row}>
              <Token size="sm" text="sm" />
              <Token size="md" text="md" />
              <Token size="lg" text="lg" />
              <Token size="xl" text="xl" />
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="visual" title="With a leading visual">
          <p>A decorative icon. It does not show in the small size.</p>
          <CodeExample imports={["import { GitBranch } from 'lucide-react'", IMPORT]} name="TokenWithVisual" code={`<Token leadingVisual={GitBranch} text="main" />`}>
            <Token leadingVisual={GitBranch} text="main" />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="issue-label" title="IssueLabelToken">
          <p>
            A token in the color of a label. {c('fillColor')} is any CSS color, usually one the person chose. The text mixes
            it with the text color, so that it stays readable in both themes.
          </p>
          <CodeExample imports={[LABEL]} name="IssueLabels" code={`<IssueLabelToken text="good first issue" fillColor="var(--color-info)" />
<IssueLabelToken text="bug" fillColor="var(--color-danger)" />
<IssueLabelToken text="docs" />`}>
            <div style={row}>
              <IssueLabelToken text="good first issue" fillColor="var(--color-info)" />
              <IssueLabelToken text="bug" fillColor="var(--color-danger)" />
              <IssueLabelToken text="docs" />
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('text'), c('string'), 'Required', 'The label.'],
            [c('size'), c("'sm' | 'md' | 'lg' | 'xl'"), c('md'), '1.25rem to 2rem high.'],
            [c('as'), c("'span' | 'a' | 'button'"), c('span'), 'The element. Links take href.'],
            [c('leadingVisual'), c('Icon component'), '–', 'Decorative icon.'],
            [c('onRemove'), c('() => void'), '–', 'Makes it removable.'],
            [c('hideRemoveButton'), c('boolean'), c('false'), 'No ×. The keyboard still removes.'],
            [c('isSelected'), c('boolean'), c('false'), 'Selected look and state.'],
            [c('disabled'), c('boolean'), c('false'), 'Not interactive and not removable.'],
            [c('fillColor'), c('string'), 'Muted gray', 'IssueLabelToken only.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>
          {c('text')} is a string, since it also names the remove button. A removable link or button keeps a × for the mouse,
          outside the element.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
