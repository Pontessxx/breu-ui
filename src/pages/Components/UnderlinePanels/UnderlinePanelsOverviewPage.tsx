import { Calendar, Layers, Send } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { UnderlinePanels } from '../../../components/molecules/UnderlinePanels/UnderlinePanels.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const IMPORT = "import { UnderlinePanels } from './components/molecules/UnderlinePanels/UnderlinePanels.tsx'"
const full = { width: '100%' } as const

function ControlledDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <UnderlinePanels aria-label="Applications" selectedIndex={index} onSelect={setIndex}>
        <UnderlinePanels.Tab>All</UnderlinePanels.Tab>
        <UnderlinePanels.Tab>Applied</UnderlinePanels.Tab>
        <UnderlinePanels.Panel>All applications.</UnderlinePanels.Panel>
        <UnderlinePanels.Panel>Applications awaiting a reply.</UnderlinePanels.Panel>
      </UnderlinePanels>
      <div>
        <Button size="sm" onClick={() => setIndex(1)}>
          Open Applied
        </Button>
      </div>
    </div>
  )
}

export function UnderlinePanelsOverviewPage() {
  return (
    <ComponentPage
      name="UnderlinePanels"
      slug="underlinepanels"
      description="UnderlinePanels are tabs that switch the content of the same page"
      status="Experimental"
      source="src/components/molecules/UnderlinePanels"
      storybookId="molecules-underlinepanels"
    >
      <p>
        Use it to split the same list by state. To move between pages with their own address, use {c('UnderlineNav')}. To
        change how the same data is shown, like a list or a board, use {c('SegmentedControl')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>The first Tab opens the first Panel, and so on. Put all the tabs first, then the panels.</p>
          <CodeExample imports={["import { UnderlinePanels } from './components/molecules/UnderlinePanels/UnderlinePanels.tsx'"]} name="ApplicationTabs" code={`<UnderlinePanels aria-label="Applications">
  <UnderlinePanels.Tab>All</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>Applied</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>Archived</UnderlinePanels.Tab>
  <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>Nothing archived yet.</UnderlinePanels.Panel>
</UnderlinePanels>`}>
            <div style={full}>
              <UnderlinePanels aria-label="Applications">
                <UnderlinePanels.Tab>All</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>Applied</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>Archived</UnderlinePanels.Tab>
                <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>Nothing archived yet.</UnderlinePanels.Panel>
              </UnderlinePanels>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="visuals" title="Icons and counters">
          <p>{c('leadingVisual')} and {c('counter')} go on each tab. The counter of the open tab is filled.</p>
          <CodeExample imports={["import { Calendar, Layers, Send } from 'lucide-react'", "import { UnderlinePanels } from './components/molecules/UnderlinePanels/UnderlinePanels.tsx'"]} name="RichTabs" code={`<UnderlinePanels aria-label="Applications by state">
  <UnderlinePanels.Tab leadingVisual={Layers} counter={24}>All</UnderlinePanels.Tab>
  <UnderlinePanels.Tab leadingVisual={Send} counter={12}>Applied</UnderlinePanels.Tab>
  <UnderlinePanels.Tab leadingVisual={Calendar} counter={5}>Interviews</UnderlinePanels.Tab>
  <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>5 interviews scheduled.</UnderlinePanels.Panel>
</UnderlinePanels>`}>
            <div style={full}>
              <UnderlinePanels aria-label="Applications by state">
                <UnderlinePanels.Tab leadingVisual={Layers} counter={24}>All</UnderlinePanels.Tab>
                <UnderlinePanels.Tab leadingVisual={Send} counter={12}>Applied</UnderlinePanels.Tab>
                <UnderlinePanels.Tab leadingVisual={Calendar} counter={5}>Interviews</UnderlinePanels.Tab>
                <UnderlinePanels.Panel>24 applications in total.</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>12 applications awaiting a reply.</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>5 interviews scheduled.</UnderlinePanels.Panel>
              </UnderlinePanels>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="scroll" title="Many tabs">
          <p>When they do not fit, the tabs scroll sideways, with no visible bar. The open tab is brought into view.</p>
          <CodeExample imports={["import { UnderlinePanels } from './components/molecules/UnderlinePanels/UnderlinePanels.tsx'"]} name="ManyTabs" code={`<UnderlinePanels aria-label="Months">
  <UnderlinePanels.Tab>January</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>February</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>March</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>April</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>May</UnderlinePanels.Tab>
  <UnderlinePanels.Tab>June</UnderlinePanels.Tab>
  <UnderlinePanels.Panel>January</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>February</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>March</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>April</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>May</UnderlinePanels.Panel>
  <UnderlinePanels.Panel>June</UnderlinePanels.Panel>
</UnderlinePanels>`}>
            <div style={full}>
              <UnderlinePanels aria-label="Months">
                <UnderlinePanels.Tab>January</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>February</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>March</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>April</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>May</UnderlinePanels.Tab>
                <UnderlinePanels.Tab>June</UnderlinePanels.Tab>
                <UnderlinePanels.Panel>January</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>February</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>March</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>April</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>May</UnderlinePanels.Panel>
                <UnderlinePanels.Panel>June</UnderlinePanels.Panel>
              </UnderlinePanels>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="controlled" title="You keep the state">
          <p>Pass {c('selectedIndex')} and {c('onSelect')} to know which tab is open, or to open one from outside.</p>
          <CodeExample imports={[IMPORT]} name="ControlledTabs" code={`const [index, setIndex] = useState(0)

<UnderlinePanels aria-label="Applications" selectedIndex={index} onSelect={setIndex}>…</UnderlinePanels>`}>
            <div style={full}>
              <ControlledDemo />
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("aria-label"), c("string"), c("Required"), "The name of the set."],
            [c("selectedIndex"), c("number"), c("–"), "The open tab, when you keep the state."],
            [c("defaultSelectedIndex"), c("number"), c("0"), "The tab that opens first."],
            [c("onSelect"), c("(index) => void"), c("–"), "Called when the tab changes."],
            [c("counter"), c("number | string"), c("–"), "Tab."],
            [c("leadingVisual"), c("Icon component"), c("–"), "Tab."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
