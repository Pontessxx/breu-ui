import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { ViewportDiagram } from '../../../components/molecules/ViewportDiagram/ViewportDiagram.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { SizeTable } from '../../../components/organisms/SizeTable/SizeTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function LayoutPage() {
  return (
    <DocsPage title="Layout" description="How pages are built in Breu: spacing, screen sizes, page types and regions">
      <DocsSection id="overview" title="Overview">
        <p>
          People read a page in a line: from top to bottom, and from left to right. A good layout lowers the effort of
          that reading and keeps what matters in view.
        </p>
        <DocsSubsection id="focused" title="Strive for a focused experience">
          <p>
            Keep the page calm. Breu uses thin lines instead of shadows, a neutral base, and color only where it has a
            function. Leave room around content, using the spacing scale.
          </p>
        </DocsSubsection>
        <DocsSubsection id="responsive" title="Design fully functional responsive experiences">
          <p>
            A page has to work on a small screen without losing anything. Every layout with more than one column needs a
            design for when the columns do not fit. The same destinations stay in the same order at any width.
          </p>
        </DocsSubsection>
        <DocsSubsection id="consistency" title="Be consistent">
          <p>Reuse the patterns of the system, and the ones people already know from the web.</p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="spacing" title="Spacing">
        <p>
          Spacing follows a base of 0.25rem. Gaps, padding and margins use only these steps.
        </p>
        <SizeTable rows={['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'].map((step) => ({ name: `--space-${step}`, preview: 'space' as const }))} />
        <DocsSubsection id="stack" title="Stack">
          <p>
            For items stacked in a column, pick one of three densities. Each points to a spacing step. The{' '}
            <Link inline to="/components/stack">Stack</Link> component takes any step of the scale, and{' '}
            <Link inline to="/components/container">Container</Link> sets the width and the side margins of a page. For a page with a
            second column, like the sections of a settings page, use{' '}
            <Link inline to="/components/splitpagelayout">SplitPageLayout</Link>.
          </p>
          <SizeTable
            rows={['condensed', 'normal', 'spacious'].map((step) => ({ name: `--stack-gap-${step}`, preview: 'stack' as const }))}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="responsive-foundations" title="Responsive foundations">
        <p>Breu has two levels of abstraction for responsive design:</p>
        <ul>
          <li>
            <b>Viewport ranges</b>, for defining the layout and navigation of a page at a high level.
          </li>
          <li>
            <b>Breakpoints</b>, for fine-tuning custom experiences. They are always mobile-first.
          </li>
        </ul>
        <DocsSubsection id="viewport-ranges" title="Viewport ranges">
          <p>
            Viewport ranges target common scenarios when designing responsive layouts. They are based on the viewport
            width, and are opinionated about the number of layout columns that can fit in a given range.
          </p>
          <p>
            They let a design break a complex multi-column experience into simpler layouts, according to the available
            space.
          </p>
          <p>
            Because they separate mobile patterns from desktop patterns clearly, pages can stay powerful on desktop and
            still offer a streamlined experience on small devices.
          </p>
          <ViewportDiagram />
          <DocsTable
            columns={['Viewport range', 'Width range', 'Columns', 'Description']}
            rows={[
              [c('narrow'), '< 48rem', '1', 'Supports a single-column layout. Also known as "mobile".'],
              [c('regular'), '>= 48rem', 'Up to 2', 'All desktop-friendly patterns start at this range.'],
              [c('wide'), '>= 90rem', 'Up to 3', 'Optional range, when a third layout column is needed.'],
            ]}
          />
          <p>
            The tokens are {c('--viewport-narrow')}, {c('--viewport-regular')} and {c('--viewport-wide')}.
          </p>
        </DocsSubsection>
        <DocsSubsection id="breakpoints" title="Breakpoints">
          <SizeTable rows={['sm', 'md', 'lg', 'xl'].map((step) => ({ name: `--breakpoint-${step}` }))} />
          <p>
            Use viewport ranges to change the layout. Use breakpoints only to adjust. A media query cannot read a CSS
            variable, so in Sass use {c('@include breu.above(md)')}.
          </p>
        </DocsSubsection>
        <DocsSubsection id="touch-targets" title="Touch targets">
          <p>
            Below md, the fields (text input, select and the like) sm, md and lg grow to 2.75rem, so a finger can reach them.
            Desktop sizes come back from md up. Buttons keep their drawn size and grow only the touch area, with the
            {c('--touch-target')} token, so the four sizes stay different on a phone.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy of a page">
        <DocsSubsection id="header" title="Header">
          <p>
            The topmost bar. It holds the logo and the global actions, like the theme switch. It stays at the top while
            the page scrolls, and it is 4rem tall (3.5rem on a phone). On a phone the search becomes an icon that opens
            full screen. See <Link inline to="/components/appshell">AppShell</Link>.
          </p>
        </DocsSubsection>
        <DocsSubsection id="side-navigation" title="Side navigation">
          <p>Takes the form that fits the width, always with the same destinations in the same order. The active item is teal.</p>
          <DocsTable
            columns={['Width', 'Form']}
            rows={[
              ['Base and sm', 'A bottom bar with up to 5 items, with the main action in the center'],
              ['md', 'A rail of 4rem with icons only, and a tooltip'],
              ['lg and xl', 'A sidebar of 15rem (240px)'],
            ]}
          />
          <p>
            <Link inline to="/components/appshell">AppShell</Link> does this switch for you, and{' '}
            <Link inline to="/components/pageheader">PageHeader</Link> is the top of each page. Use breadcrumbs for hierarchy, and
            pagination for long lists.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="page-types" title="Page types">
        <DocsSubsection id="full-pages" title="Full pages">
          <p>
            The classic centered page. Content is limited to {c('--container-max')}, to keep a good number of words per
            line. Apps with large tables are the exception, and use the full width.
          </p>
          <SizeTable rows={[{ name: '--container-max' }]} />
        </DocsSubsection>
        <DocsSubsection id="split-pages" title="Split pages">
          <p>
            For side navigation, filters and list and detail. The sidebar stays on the left and scrolls on its own. It is
            never on the right edge, where it would meet the scrollbar.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="layout-regions" title="Layout regions">
        <DocsTable
          columns={['Region', 'Holds']}
          rows={[
            ['Header', 'The logo and global actions'],
            ['Navigation', 'The sidebar, rail or bottom bar'],
            ['Content', 'The main subject of the page. The other regions support it.'],
            ['Side panel', 'Details and a table of contents, like On this page'],
          ]}
        />
      </DocsSection>

      <DocsSection id="responsive-behavior" title="Responsive behavior">
        <p>Below md, the page is a single column. These are the common ways to adapt.</p>
        <DocsSubsection id="split-into-pages" title="Split into different pages">
          <p>For list and detail, like settings. Show only the list or only the detail, and let people go back to the list.</p>
        </DocsSubsection>
        <DocsSubsection id="stack-vertically" title="Stack vertically">
          <p>
            A side panel goes above or below the content. If the panel has many links, it pushes the content down: show a
            short summary instead.
          </p>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
