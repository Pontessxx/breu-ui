import { Copy, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Link } from '../../../components/atoms/Link/Link.tsx'
import { Breadcrumbs } from '../../../components/molecules/Breadcrumbs/Breadcrumbs.tsx'
import { DocsExample } from '../../../components/molecules/DocsExample/DocsExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ActionList } from '../../../components/molecules/ActionList/ActionList.tsx'
import { ActionMenu } from '../../../components/molecules/ActionMenu/ActionMenu.tsx'
import { NavList } from '../../../components/molecules/NavList/NavList.tsx'
import { Pagination } from '../../../components/molecules/Pagination/Pagination.tsx'
import { SegmentedControl } from '../../../components/molecules/SegmentedControl/SegmentedControl.tsx'
import { UnderlineNav } from '../../../components/molecules/UnderlineNav/UnderlineNav.tsx'
import { UnderlinePanels } from '../../../components/molecules/UnderlinePanels/UnderlinePanels.tsx'
import { Wireframe, WireframeRow } from '../../../components/molecules/Wireframe/Wireframe.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './NavigationPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

function PaginationDemo() {
  const [page, setPage] = useState(2)
  return <Pagination pageCount={5} currentPage={page} onPageChange={(_event, next) => setPage(next)} />
}

export function NavigationPage() {
  return (
    <DocsPage title="Navigation" description="How people find where they are and where they can go next">
      <p>
        Navigation patterns help people understand where they are and where they can go next. This page is an overview.
        Each component has its own guidelines.
      </p>

      <DocsSection id="best-practices" title="Best practices">
        <p>Prioritize clarity and simplicity.</p>
        <DocsSubsection id="orientation" title="Clear user orientation">
          <p>
            People should always know where they are. The active item is marked in teal, and the page has one h1 with its
            title. Clear cues leave less room for doubt.
          </p>
        </DocsSubsection>
        <DocsSubsection id="streamlined-choices" title="Streamlined choices">
          <p>
            Keep the navigation short, and keep the essential items within reach. The same destinations appear in the same
            order at any width.
          </p>
        </DocsSubsection>
        <DocsSubsection id="contextual-transitions" title="Contextual transitions">
          <p>
            Balance clarity against interruption. A new page or a dialog tells the person that the context changed, but too
            many of them add effort.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="shifts" title="Contextual shifts and transitions">
        <p>Navigation can be described by what happens to the page.</p>
        <DocsSubsection id="new-page" title="Entirely new page">
          <p>
            The default for a link and for a form that is sent. The URL changes. A child page gives a way back, like a
            breadcrumb or a back button. If the page has unsaved changes, warn before leaving. See the Saving pattern.
          </p>
        </DocsSubsection>
        <DocsSubsection id="same-page-state" title="Same page, different state">
          <p>Avoid a full reload when you can, like when a filter changes. The URL may or may not change.</p>
        </DocsSubsection>
        <DocsSubsection id="same-page-spot" title="New spot on the same page">
          <p>
            Scrolls to a section or moves focus to a field. The content does not change. If the target is an anchor on the
            page, the URL changes.
          </p>
        </DocsSubsection>
        <DocsSubsection id="dialog" title="Moving into a dialog">
          <p>
            Focus moves into the dialog, and the rest of the page is blocked until it closes. The URL may or may not change.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="patterns" title="Patterns and components">
        <DocsSubsection id="sidebar" title="Sidebar">
          <p>
            A vertical list of links, for moving between a parent and its detail pages. It is often the side of a split
            page. Activating an item changes the URL. The active item has a tinted background, teal text and a stronger
            weight.
          </p>
          <DocsExample narrow>
            <NavList aria-label="Primitives">
              <NavList.Item to="/primitives/color">Color</NavList.Item>
              <NavList.Item to="/primitives/size">Size</NavList.Item>
              <NavList.Item to="/primitives/typography">Typography</NavList.Item>
            </NavList>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="tree-view" title="Tree view">
          <p>
            A tree view is not navigation by meaning, because it selects an option from a hierarchy. It is often used for
            parent and detail, and the URL may change. Breu has no tree view yet.
          </p>
        </DocsSubsection>

        <DocsSubsection id="tabs" title="Tabs">
          <p>
            Switch between related views in a consistent context. A set of tabs must not mix two behaviors: either every
            tab changes the URL, or every tab only changes the panel.
          </p>
          <p>
            <Link inline to="/components/underlinenav">UnderlineNav</Link> is for tabs that are links. Each one has its own URL.
          </p>
          <DocsExample>
            <UnderlineNav aria-label="Account">
              <UnderlineNav.Item href="#overview" aria-current="page">Overview</UnderlineNav.Item>
              <UnderlineNav.Item href="#transactions" counter={12}>Transactions</UnderlineNav.Item>
              <UnderlineNav.Item href="#goals">Goals</UnderlineNav.Item>
            </UnderlineNav>
          </DocsExample>
          <p>
            <Link inline to="/components/underlinepanels">UnderlinePanels</Link> is for tabs that only change the panel below them.
          </p>
          <DocsExample>
            <UnderlinePanels aria-label="Period">
              <UnderlinePanels.Tab>Month</UnderlinePanels.Tab>
              <UnderlinePanels.Tab>Quarter</UnderlinePanels.Tab>
              <UnderlinePanels.Panel>Spending for this month.</UnderlinePanels.Panel>
              <UnderlinePanels.Panel>Spending for this quarter.</UnderlinePanels.Panel>
            </UnderlinePanels>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="menu" title="Menu">
          <p>
            A menu is not navigation by meaning, but its items can open a dialog or change the URL. It is also where the
            tabs go when there is no room for them, and where the filters of a sidebar go on a narrow screen. The URL may
            or may not change.
          </p>
          <DocsExample narrow>
            <ActionMenu>
              <ActionMenu.Button>Actions</ActionMenu.Button>
              <ActionMenu.Overlay>
                <ActionList.Item>
                  <ActionList.LeadingVisual><Pencil /></ActionList.LeadingVisual>
                  Edit
                </ActionList.Item>
                <ActionList.Item>
                  <ActionList.LeadingVisual><Copy /></ActionList.LeadingVisual>
                  Duplicate
                </ActionList.Item>
                <ActionList.Divider />
                <ActionList.Item variant="danger">
                  <ActionList.LeadingVisual><Trash2 /></ActionList.LeadingVisual>
                  Delete
                </ActionList.Item>
              </ActionMenu.Overlay>
            </ActionMenu>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="breadcrumbs" title="Breadcrumbs">
          <p>
            Show the location as a list, where each item is one level deeper than the one before. Activating an item changes
            the URL. The last item is the current page, and it is not a link.
          </p>
          <DocsExample>
            <Breadcrumbs>
              <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
              <Breadcrumbs.Item to="/foundations/layout">Foundations</Breadcrumbs.Item>
              <Breadcrumbs.Item to="/foundations/layout" selected>Layout</Breadcrumbs.Item>
            </Breadcrumbs>
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="pagination" title="Pagination">
          <p>
            Move in sequence through a collection that is split into parts. Activating an item changes the URL. Place it
            right below the collection it controls.
          </p>
          <DocsExample>
            <PaginationDemo />
          </DocsExample>
        </DocsSubsection>

        <DocsSubsection id="segmented-control" title="Segmented control">
          <p>
            For filtering, sorting, or changing the format of a view, like List, Board and Calendar. It may or may not
            change the URL.
          </p>
          <DocsExample>
            <SegmentedControl aria-label="View"><SegmentedControl.Button>List</SegmentedControl.Button><SegmentedControl.Button>Board</SegmentedControl.Button><SegmentedControl.Button>Calendar</SegmentedControl.Button></SegmentedControl>
          </DocsExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="choosing-tabs" title="Choosing a pattern for tabbed navigation">
        <p>Start with the question of what happens when the person picks a tab.</p>
        <DocsTable
          columns={['If picking it…', 'Use']}
          rows={[
            ['Changes the URL, and loads another page', 'UnderlineNav, where every tab is a link'],
            ['Only changes the panel on the same page', 'UnderlinePanels'],
            ['Is a filter, a sort, or a format, not a place', 'Segmented control'],
            ['Has no room, with many tabs', 'A menu for the ones that do not fit'],
          ]}
        />
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <p>Navigation stays close to the content it affects. A pagination sits right under its collection.</p>
        <DocsSubsection id="same-context" title="Layouts for navigating in the same context">
          <p>
            <b>Parent and detail.</b> A sidebar that stays on the page lists the parents. The content area shows the detail
            of the one selected. The settings of a product work this way. Use{' '}
            <Link inline to="/components/splitpagelayout">SplitPageLayout</Link> for the two columns.
          </p>
          <WireframeRow>
            <Wireframe title="Regular" size="regular" regions={[{ kind: 'nav', label: 'Nav' }, { kind: 'content', label: 'Detail' }]} />
          </WireframeRow>
          <p>
            <b>Tabbed interfaces.</b> The tabs sit right above the content they control, below the page title.
          </p>
          <WireframeRow>
            <Wireframe
              title="Regular"
              size="regular"
              regions={[{ kind: 'content', children: [{ kind: 'bar', label: 'Tabs' }, { kind: 'content', label: 'Panel' }] }]}
            />
          </WireframeRow>
        </DocsSubsection>
        <DocsSubsection id="headings" title="Headings and hierarchical page sections">
          <p>
            The page header shows the location. It can hold the breadcrumbs, or a link up one level. The page title is the
            h1. Sections inside use h2, then h3 and below, in order, and each one is styled to match its level.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="responsive" title="Responsive navigation">
        <p>The destinations and their order do not change. Only the form changes with the width.</p>
        <DocsTable
          columns={['Width', 'Form']}
          rows={[
            ['Base and sm', 'A bottom bar with up to 5 items, with the main action in the center'],
            ['md', 'A rail of 4rem with icons only, and a tooltip'],
            ['lg and xl', 'A sidebar of 15rem (240px)'],
          ]}
        />
        <p>
          <Link inline to="/components/appshell">AppShell</Link> does this switch for you. See also the{' '}
          <Link inline to="/foundations/layout">Layout</Link> foundation.
        </p>
        <p>
          On a wide screen, the sidebar is always visible. On a narrow one, what it does depends on how it relates to the
          content.
        </p>

        <DocsSubsection id="sidebar-as-index" title="Sidebar as an index of links to detail pages">
          <p>
            On a narrow screen the sidebar is hidden when a detail page is open. The person goes back to the index. If the
            flow is one level deep, show a back link to the parent. If it is deeper, use breadcrumbs, so they can go to
            any level. Breadcrumbs can also show on wide screens.
          </p>
          <WireframeRow>
            <Wireframe title="Regular" size="regular" regions={[{ kind: 'nav', label: 'Index' }, { kind: 'content', label: 'Detail' }]} />
            <Wireframe title="Narrow, index" size="narrow" regions={[{ kind: 'nav', label: 'Index' }]} />
            <Wireframe
              title="Narrow, detail"
              size="narrow"
              regions={[{ kind: 'content', children: [{ kind: 'bar', label: '‹ Back' }, { kind: 'content', label: 'Detail' }] }]}
            />
          </WireframeRow>
        </DocsSubsection>

        <DocsSubsection id="sidebar-as-filters" title="Sidebar as a set of filter options">
          <p>
            On a narrow screen the sidebar is hidden, and the filters become the items of a menu.
          </p>
          <WireframeRow>
            <Wireframe title="Regular" size="regular" regions={[{ kind: 'nav', label: 'Filters' }, { kind: 'content', label: 'List' }]} />
            <Wireframe
              title="Narrow"
              size="narrow"
              regions={[{ kind: 'content', children: [{ kind: 'bar', label: 'Filter ▾' }, { kind: 'content', label: 'List' }] }]}
            />
          </WireframeRow>
          <h4 className="navigation-page__heading">Filter menu</h4>
          <p>
            Use a menu in most cases. When there are too many options, use a bottom sheet. There is no hard limit, but 15
            items is a good ceiling when you are unsure.
          </p>
          <DocsExample narrow>
            <ActionMenu>
              <ActionMenu.Button>Filter</ActionMenu.Button>
              <ActionMenu.Overlay>
                <ActionList selectionVariant="single">
                  <ActionList.Item selected>All</ActionList.Item>
                  <ActionList.Item>Open</ActionList.Item>
                  <ActionList.Item>Closed</ActionList.Item>
                </ActionList>
              </ActionMenu.Overlay>
            </ActionMenu>
          </DocsExample>
          <h4 className="navigation-page__heading">Menu trigger options</h4>
          <p>
            By default the trigger is a button in the header of the content. The heading of the content can be the trigger
            instead. If it is, it needs hover, focus and pressed styles, and a small arrow after it, so it reads as
            something to press. Its text is the name of the selected filter.
          </p>
        </DocsSubsection>

        <DocsSubsection id="mixed-sidebar" title="Sidebar with detail links and filters">
          <p>
            When a sidebar has both, the filters move to a menu and the detail links move to an index page.
          </p>
          <WireframeRow>
            <Wireframe
              title="Regular"
              size="regular"
              regions={[{ kind: 'nav', label: 'Links + filters' }, { kind: 'content', label: 'Detail' }]}
            />
            <Wireframe title="Narrow, index" size="narrow" regions={[{ kind: 'nav', label: 'Index' }]} />
            <Wireframe
              title="Narrow, detail"
              size="narrow"
              regions={[{ kind: 'content', children: [{ kind: 'bar', label: 'Filter ▾' }, { kind: 'content', label: 'Detail' }] }]}
            />
          </WireframeRow>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsSubsection id="focus-and-targets" title="Focus and touch targets">
          <p>
            Keyboard focus is always visible, in the accent color. Touch targets are at least 2.75rem on small screens. The
            current link has {c('aria-current="page"')}, which the active item sets for you.
          </p>
        </DocsSubsection>
        <DocsSubsection id="skip-links" title="Skip links">
          <p>
            Add a link to skip repeated blocks, like the global navigation, and dense ones, like the header of a big table.
          </p>
        </DocsSubsection>
        <DocsSubsection id="tab-order" title="Tab order">
          <p>The order of the keyboard follows the visual order. Inside a set of tabs, the arrow keys move between tabs.</p>
        </DocsSubsection>
        <DocsSubsection id="scannable-headings" title="Scannable headings">
          <p>A correct heading structure helps screen reader users move through the page.</p>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
