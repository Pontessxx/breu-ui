import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { LayoutBox } from '../LayoutBox.tsx'
import { exampleParts } from '../exampleSource.ts'
import { AccountList } from './AccountList.tsx'
import accountSource from './AccountList.tsx?raw'

const c = (text: string) => <Code size="md">{text}</Code>
const IMPORT = "import { Stack } from './components/atoms/Stack/Stack.tsx'"
const full = { width: '100%' } as const

export function StackOverviewPage() {
  return (
    <ComponentPage
      name="Stack"
      slug="stack"
      description="Stack lays out its children in a column or a row, with the same space between them"
      status="Experimental"
      source="src/components/atoms/Stack"
      storybookId="atoms-stack"
    >
      <p>Use it for the space between things, instead of margins.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="vertical" title="Vertical">
          <p>The default, with 1rem between items.</p>
          <CodeExample imports={[IMPORT]} name="VerticalStack" code={`<Stack>
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>`}>
            <div style={full}>
              <Stack>
                <LayoutBox>1</LayoutBox>
                <LayoutBox>2</LayoutBox>
                <LayoutBox>3</LayoutBox>
              </Stack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="horizontal" title="Horizontal">
          <p>The items side by side.</p>
          <CodeExample imports={[IMPORT]} name="HorizontalStack" code={`<Stack direction="horizontal" gap="xs">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>`}>
            <div style={full}>
              <Stack direction="horizontal" gap="xs">
                <LayoutBox>1</LayoutBox>
                <LayoutBox>2</LayoutBox>
                <LayoutBox>3</LayoutBox>
              </Stack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="data" title="Filling it with data">
          <p>
            The outer Stack is the {c('ul')}, and {c('map')} makes one {c('li')} for each item, which is a row.
          </p>
          <CodeExample {...exampleParts(accountSource)}>
            <div style={full}>
              <AccountList />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="grow" title="Growing items">
          <p>{c('Stack.Item')} with {c('grow')} takes the room that is left.</p>
          <CodeExample imports={[IMPORT]} name="GrowingStack" code={`<Stack direction="horizontal" gap="sm">
  <Stack.Item grow>
    <div>grows</div>
  </Stack.Item>
  <div>fits</div>
</Stack>`}>
            <div style={full}>
              <Stack direction="horizontal" gap="sm">
                <Stack.Item grow>
                  <LayoutBox>grows</LayoutBox>
                </Stack.Item>
                <LayoutBox>fits</LayoutBox>
              </Stack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="responsive" title="Responsive">
          <p>A column on small screens and a row from 768px.</p>
          <CodeExample imports={[IMPORT]} name="ResponsiveStack" code={`<Stack direction={{ base: 'vertical', md: 'horizontal' }} gap="sm">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>`}>
            <div style={full}>
              <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap="sm">
                <LayoutBox>1</LayoutBox>
                <LayoutBox>2</LayoutBox>
                <LayoutBox>3</LayoutBox>
              </Stack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="alignment" title="Alignment">
          <p>{c('justify')} places the items along the stack, and {c('align')} places them across it.</p>
          <CodeExample imports={[IMPORT]} name="AlignedStack" code={`<Stack direction="horizontal" justify="space-between" align="center">
  <Stack.Item>start</Stack.Item>
  <Stack.Item>end</Stack.Item>
</Stack>`}>
            <div style={full}>
              <Stack direction="horizontal" justify="space-between" align="center">
                <Stack.Item>
                  <LayoutBox tall>start</LayoutBox>
                </Stack.Item>
                <Stack.Item>
                  <LayoutBox>end</LayoutBox>
                </Stack.Item>
              </Stack>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("direction"), c("'vertical' | 'horizontal' | per breakpoint"), c("vertical"), "base, sm, md, lg and xl."],
            [c("gap"), c("'none' | '2xs' … '3xl'"), c("md"), "Space between items."],
            [c("padding"), c("'none' | '2xs' … '3xl'"), c("none"), "Space inside."],
            [c("align"), c("'stretch' | 'start' | 'center' | 'end' | 'baseline'"), c("stretch"), "Cross axis."],
            [c("justify"), c("'start' | 'center' | 'end' | 'space-between' | 'space-evenly'"), c("start"), "Main axis."],
            [c("wrap"), c("boolean"), c("false"), "Goes to the next line."],
            [c("as"), c("element"), c("div"), "Stack and Stack.Item. Like ul and li."],
            [c("grow / shrink"), c("boolean"), c("false / true"), "Stack.Item."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
