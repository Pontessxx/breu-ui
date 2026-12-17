import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { LabelGroup } from '../../../components/molecules/LabelGroup/LabelGroup.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const column = { width: 'min(18rem, 100%)' } as const

export function LabelGroupOverviewPage() {
  return (
    <ComponentPage
      name="LabelGroup"
      slug="labelgroup"
      description="LabelGroup lays out related labels and hides what does not fit"
      status="Experimental"
      source="src/components/molecules/LabelGroup"
      storybookId="molecules-labelgroup"
    >
      <p>Use it for a set of Label or Token that belong together.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="All of them">
          <p>They wrap in as many lines as needed.</p>
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'", "import { LabelGroup } from './components/molecules/LabelGroup/LabelGroup.tsx'"]} name="LabelGroupDefault" code={`<LabelGroup>
  <Label>Remote</Label>
  <Label>Senior</Label>
  <Label>React</Label>
  <Label>TypeScript</Label>
  <Label>Design system</Label>
  <Label>Accessibility</Label>
</LabelGroup>`}>
            <div style={column}>
              <LabelGroup>
                <Label>Remote</Label>
                <Label>Senior</Label>
                <Label>React</Label>
                <Label>TypeScript</Label>
                <Label>Design system</Label>
                <Label>Accessibility</Label>
              </LabelGroup>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="count" title="A fixed number">
          <p>The button shows the others on top of the page.</p>
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'", "import { LabelGroup } from './components/molecules/LabelGroup/LabelGroup.tsx'"]} name="LabelGroupCount" code={`<LabelGroup visibleChildCount={3}>
  <Label>Remote</Label>
  <Label>Senior</Label>
  <Label>React</Label>
  <Label>TypeScript</Label>
  <Label>Design system</Label>
  <Label>Accessibility</Label>
</LabelGroup>`}>
            <div style={column}>
              <LabelGroup visibleChildCount={3}>
                <Label>Remote</Label>
                <Label>Senior</Label>
                <Label>React</Label>
                <Label>TypeScript</Label>
                <Label>Design system</Label>
                <Label>Accessibility</Label>
              </LabelGroup>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="auto" title="As many as fit">
          <p>{c('auto')} keeps one line.</p>
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'", "import { LabelGroup } from './components/molecules/LabelGroup/LabelGroup.tsx'"]} name="LabelGroupAuto" code={`<LabelGroup visibleChildCount="auto">
  <Label>Remote</Label>
  <Label>Senior</Label>
  <Label>React</Label>
  <Label>TypeScript</Label>
  <Label>Design system</Label>
  <Label>Accessibility</Label>
</LabelGroup>`}>
            <div style={column}>
              <LabelGroup visibleChildCount="auto">
                <Label>Remote</Label>
                <Label>Senior</Label>
                <Label>React</Label>
                <Label>TypeScript</Label>
                <Label>Design system</Label>
                <Label>Accessibility</Label>
              </LabelGroup>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="inline" title="Inline">
          <p>{c('overflowStyle')} inline shows them in place.</p>
          <CodeExample imports={["import { Label } from './components/atoms/Label/Label.tsx'", "import { LabelGroup } from './components/molecules/LabelGroup/LabelGroup.tsx'"]} name="LabelGroupInline" code={`<LabelGroup visibleChildCount={2} overflowStyle="inline">
  <Label>Remote</Label>
  <Label>Senior</Label>
  <Label>React</Label>
  <Label>TypeScript</Label>
  <Label>Design system</Label>
  <Label>Accessibility</Label>
</LabelGroup>`}>
            <div style={column}>
              <LabelGroup visibleChildCount={2} overflowStyle="inline">
                <Label>Remote</Label>
                <Label>Senior</Label>
                <Label>React</Label>
                <Label>TypeScript</Label>
                <Label>Design system</Label>
                <Label>Accessibility</Label>
              </LabelGroup>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("visibleChildCount"), c("number | 'auto'"), c("All"), "How many show."],
            [c("overflowStyle"), c("'overlay' | 'inline'"), c("overlay"), "Where the others show."],
            [c("as"), c("ElementType"), c("ul"), "The element."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
