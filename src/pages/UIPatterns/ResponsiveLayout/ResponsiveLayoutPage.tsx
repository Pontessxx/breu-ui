import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Stack } from '../../../components/atoms/Stack/Stack.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ShowcaseItem } from '../../../components/molecules/ShowcaseItem/ShowcaseItem.tsx'
import { SplitPageLayout } from '../../../components/molecules/SplitPageLayout/SplitPageLayout.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import { LayoutBox } from '../../Components/LayoutBox.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ResponsiveLayoutPage() {
  return (
    <DocsPage title="Responsive layout" description="How a page changes from a phone to a wide screen, and which part decides what">
      <p>
        A responsive page keeps the same content and the same destinations at every width, and only changes how they are
        arranged. This pattern says which part of the page decides what changes, so a phone, a tablet and a desktop all get a
        layout that was made for them, not a squeezed copy of the biggest one.
      </p>

      <DocsSection id="ranges" title="Ranges">
        <p>
          Design for two layouts and add a third only when it pays off. The ranges and the breakpoint tokens are on the{' '}
          <Link inline to="/foundations/layout">Layout</Link> foundation.
        </p>
        <DocsTable
          columns={['Range', 'Width', 'Columns', 'Use for']}
          rows={[
            [c('narrow'), '< 48rem', '1', 'A phone. One column, with the navigation at the bottom.'],
            [c('regular'), '>= 48rem', 'Up to 2', 'A tablet or a laptop. The side navigation and a second column start here.'],
            [c('wide'), '>= 90rem', 'Up to 3', 'Optional. Only when a third column helps, like a detail pane.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="what-changes" title="What changes, and who changes it">
        <p>
          The components already adapt. Your job is to use them as intended and not to fight them with fixed widths.
        </p>
        <DocsTable
          columns={['Part', 'Narrow', 'Regular and wide', 'Decided by']}
          rows={[
            [<Link key="app" to="/components/appshell">AppShell</Link>, 'A bottom bar with up to 5 items', 'A 4rem rail at md, a 15rem sidebar at lg', 'The viewport'],
            [<Link key="cont" to="/components/container">Container</Link>, '1rem side margin', '1.75rem side margin', 'The viewport'],
            [<Link key="stack" to="/components/stack">Stack</Link>, 'A column, by default', 'A row, if you ask for it with direction', 'The viewport'],
            [<Link key="split" to="/components/splitpagelayout">SplitPageLayout</Link>, 'The pane and the content stack', 'Side by side', 'Its own width'],
            [<Link key="table" to="/components/table">Table</Link>, 'Cards, one per row', 'A table', 'Its own width'],
            [<Link key="ph" to="/components/pageheader">PageHeader</Link>, 'The actions go below the title', 'The actions sit beside it', 'Its own width'],
            [<Link key="menu" to="/components/actionmenu">ActionMenu</Link>, 'Opens as a sheet at the bottom', 'Opens next to the button', 'The viewport'],
          ]}
        />
      </DocsSection>

      <DocsSection id="viewport-or-container" title="Viewport or container">
        <p>
          Two things can decide a layout. The <b>viewport</b> decides the frame of the page: the navigation, the margins, the
          number of columns. The <b>container</b> decides a component, because the same component can sit in a wide page or in
          a narrow panel. A component that looks at the window breaks when it is moved into a panel.
        </p>
        <DocsExample>
          <ShowcaseItem title="Wide container" tone="do" caption="Side by side, because the layout has room.">
            <div style={{ width: '100%' }}>
              <SplitPageLayout>
                <SplitPageLayout.Pane aria-label="Sections, wide" width="sm">
                  <LayoutBox>Pane</LayoutBox>
                </SplitPageLayout.Pane>
                <SplitPageLayout.Content>
                  <LayoutBox>Content</LayoutBox>
                </SplitPageLayout.Content>
              </SplitPageLayout>
            </div>
          </ShowcaseItem>
          <ShowcaseItem title="Narrow container" tone="do" caption="Stacked, on the same screen, because the layout is narrow.">
            <div style={{ width: '16rem', maxWidth: '100%' }}>
              <SplitPageLayout>
                <SplitPageLayout.Pane aria-label="Sections, narrow">
                  <LayoutBox>Pane</LayoutBox>
                </SplitPageLayout.Pane>
                <SplitPageLayout.Content>
                  <LayoutBox>Content</LayoutBox>
                </SplitPageLayout.Content>
              </SplitPageLayout>
            </div>
          </ShowcaseItem>
        </DocsExample>
        <DocsSubsection id="stack-direction" title="A row that becomes a column">
          <p>
            Give {c('Stack')} a direction for each range, from the phone up: {c("{ base: 'vertical', md: 'horizontal' }")}.
            Resize the window to see it change.
          </p>
          <DocsExample>
            <Stack direction={{ base: 'vertical', md: 'horizontal' }} gap="sm">
              <Stack.Item grow>
                <LayoutBox tall>1</LayoutBox>
              </Stack.Item>
              <Stack.Item grow>
                <LayoutBox tall>2</LayoutBox>
              </Stack.Item>
              <Stack.Item grow>
                <LayoutBox tall>3</LayoutBox>
              </Stack.Item>
            </Stack>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="content" title="Content rules">
        <ul>
          <li>The same destinations, in the same order, at every width. Only their form changes.</li>
          <li>Do not hide what people need. Move it: from a row of buttons to a menu, from a sidebar to a list above the content.</li>
          <li>Put the shorter column first when two columns stack, or the one that decides what the other shows.</li>
          <li>Never make the page scroll sideways. A wide table scrolls inside its own area, or becomes cards.</li>
          <li>Let text wrap. Long words and numbers must not push the layout wider than the screen.</li>
          <li>Prefer a column of full-width controls to a row of small ones on a phone.</li>
        </ul>
      </DocsSection>

      <DocsSection id="touch" title="Touch and the edges of the screen">
        <ul>
          <li>Below md, the controls sm, md and lg grow to 2.75rem, so a finger can reach them. Keep the space between them.</li>
          <li>Do not rely on hover. Anything that shows on hover must also show on focus and on tap.</li>
          <li>
            The bottom of a phone has a bar of its own. Keep fixed bars clear of it with{' '}
            {c('env(safe-area-inset-bottom)')}; the page already asks for the full screen with {c('viewport-fit=cover')}.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <ul>
          <li>The page must work at 320px wide, and when the text is zoomed to 200%, with no scroll in two directions.</li>
          <li>Support both orientations. Do not lock the page to one.</li>
          <li>The reading and focus order is the order of the code. Stacking must not change it.</li>
          <li>Touch targets at least 2.75rem. Pointer-only gestures, like a swipe, need a button that does the same.</li>
        </ul>
      </DocsSection>

      <DocsSection id="components-used" title="Components used">
        <ul>
          <li><Link to="/components/appshell">AppShell</Link>, <Link to="/components/container">Container</Link> and <Link to="/components/stack">Stack</Link>, for the frame.</li>
          <li><Link inline to="/components/splitpagelayout">SplitPageLayout</Link>, for a second column.</li>
          <li><Link to="/components/table">Table</Link> and <Link to="/patterns/tables-and-lists">Tables and lists</Link>, for data.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
