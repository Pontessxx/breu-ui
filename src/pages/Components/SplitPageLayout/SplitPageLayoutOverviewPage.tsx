import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SplitPageLayout } from '../../../components/molecules/SplitPageLayout/SplitPageLayout.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { LayoutBox } from '../LayoutBox.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const IMPORT = "import { SplitPageLayout } from './components/molecules/SplitPageLayout/SplitPageLayout.tsx'"
const full = { width: '100%' } as const

function RememberedWidth() {
  const [width, setWidth] = useState<number>(20)
  return (
    <div style={full}>
      <SplitPageLayout>
        <SplitPageLayout.Pane aria-label="Sections" width={width} resizable onResizeEnd={setWidth}>
          <LayoutBox tall>Drag the edge</LayoutBox>
        </SplitPageLayout.Pane>
        <SplitPageLayout.Content>
          <LayoutBox tall>Saved width: {width}rem</LayoutBox>
        </SplitPageLayout.Content>
      </SplitPageLayout>
    </div>
  )
}

export function SplitPageLayoutOverviewPage() {
  return (
    <ComponentPage
      name="SplitPageLayout"
      slug="splitpagelayout"
      description="SplitPageLayout puts a side pane next to the content of a page"
      status="Experimental"
      source="src/components/molecules/SplitPageLayout"
      storybookId="molecules-splitpagelayout"
    >
      <p>
        Two columns: a pane with navigation, filters or details, and the content. Below 36rem of width, the columns stack.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Pane at the start">
          <p>
            The order in the code is the order on the screen. Write the {c('Pane')} before the {c('Content')} to have it on
            the left.
          </p>
          <CodeExample imports={[IMPORT]} name="PaneAtStart" code={`<SplitPageLayout>
  <SplitPageLayout.Pane aria-label="Sections" width="sm">
    …
  </SplitPageLayout.Pane>
  <SplitPageLayout.Content>…</SplitPageLayout.Content>
</SplitPageLayout>`}>
            <div style={full}>
              <SplitPageLayout>
                <SplitPageLayout.Pane aria-label="Sections" width="sm">
                  <LayoutBox tall>Pane</LayoutBox>
                </SplitPageLayout.Pane>
                <SplitPageLayout.Content>
                  <LayoutBox tall>Content</LayoutBox>
                </SplitPageLayout.Content>
              </SplitPageLayout>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="end" title="Pane at the end">
          <p>Write it after the {c('Content')}. The divider moves to the other side by itself.</p>
          <CodeExample imports={[IMPORT]} name="PaneAtEnd" code={`<SplitPageLayout>
  <SplitPageLayout.Content>…</SplitPageLayout.Content>
  <SplitPageLayout.Pane aria-label="Details" width="sm">
    …
  </SplitPageLayout.Pane>
</SplitPageLayout>`}>
            <div style={full}>
              <SplitPageLayout>
                <SplitPageLayout.Content>
                  <LayoutBox tall>Content</LayoutBox>
                </SplitPageLayout.Content>
                <SplitPageLayout.Pane aria-label="Details" width="sm">
                  <LayoutBox tall>Pane</LayoutBox>
                </SplitPageLayout.Pane>
              </SplitPageLayout>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="resizable" title="Resizable">
          <p>
            With {c('resizable')}, the inner edge becomes a handle. {c('width')} is the starting width.{' '}
            {c('onResizeEnd')} gives the new width in rem when the person lets go or presses a key. Save it and pass it
            back in {c('width')} to remember it.
          </p>
          <CodeExample imports={["import { useState } from 'react'", IMPORT]} name="ResizablePane" code={`const [width, setWidth] = useState(20)

<SplitPageLayout>
  <SplitPageLayout.Pane aria-label="Sections" width={width} resizable onResizeEnd={setWidth}>
    …
  </SplitPageLayout.Pane>
  <SplitPageLayout.Content>…</SplitPageLayout.Content>
</SplitPageLayout>`}>
            <RememberedWidth />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="sticky" title="Sticky pane">
          <p>
            With {c('sticky')}, the pane follows the scroll. Use {c('offset')} for the room the page header takes, like the{' '}
            {c('4rem')} of the app header.
          </p>
          <CodeExample imports={[IMPORT]} name="StickyPane" code={`<SplitPageLayout>
  <SplitPageLayout.Pane aria-label="Sections" sticky offset="4rem">
    …
  </SplitPageLayout.Pane>
  <SplitPageLayout.Content>…</SplitPageLayout.Content>
</SplitPageLayout>`}>
            <div style={full}>
              <SplitPageLayout>
                <SplitPageLayout.Pane aria-label="Sections" width="sm" sticky>
                  <LayoutBox tall>Sticky</LayoutBox>
                </SplitPageLayout.Pane>
                <SplitPageLayout.Content>
                  <LayoutBox tall>Long content</LayoutBox>
                </SplitPageLayout.Content>
              </SplitPageLayout>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="narrow" title="Narrow">
          <p>
            Below 36rem, the pane and the content stack, in the order of the code, and the handle goes away. It follows the
            width of the layout, not of the window.
          </p>
          <CodeExample imports={[IMPORT]} name="NarrowLayout" code={`<SplitPageLayout>
  <SplitPageLayout.Pane aria-label="Sections">…</SplitPageLayout.Pane>
  <SplitPageLayout.Content>…</SplitPageLayout.Content>
</SplitPageLayout>`}>
            <div style={{ width: '22rem', maxWidth: '100%' }}>
              <SplitPageLayout>
                <SplitPageLayout.Pane aria-label="Sections">
                  <LayoutBox tall>Pane</LayoutBox>
                </SplitPageLayout.Pane>
                <SplitPageLayout.Content>
                  <LayoutBox tall>Content</LayoutBox>
                </SplitPageLayout.Content>
              </SplitPageLayout>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="props-layout" title="SplitPageLayout">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('as'), c('ElementType'), c('div'), 'The element.'],
              [c('children'), c('ReactNode'), '', 'One Pane and one Content, in the order they should appear.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="props-pane" title="SplitPageLayout.Pane">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), '', 'The name of the pane. Required.'],
              [c('as'), c('ElementType'), c('aside'), 'The element. Use nav when the pane is a list of links.'],
              [c('width'), c("'sm' | 'md' | 'lg' | number"), c('md'), 'sm is 15rem, md is 20rem and lg is 25rem. A number is in rem.'],
              [c('resizable'), c('boolean'), c('false'), 'Shows a handle to drag, or to use with the arrow keys. Between 12rem and 40rem, leaving at least 16rem for the content.'],
              [c('onResizeEnd'), c('(width: number) => void'), '', 'The new width, in rem, after a drag or a key.'],
              [c('sticky'), c('boolean'), c('false'), 'The pane follows the scroll.'],
              [c('offset'), c('string'), c('0'), 'A CSS length the sticky pane leaves free at the top.'],
              [c('padding'), c("'normal' | 'none'"), c('normal'), 'The space inside the pane.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="props-content" title="SplitPageLayout.Content">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('as'), c('ElementType'), c('div'), 'The element.'],
              [c('padding'), c("'normal' | 'none'"), c('normal'), 'The space around the content.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
