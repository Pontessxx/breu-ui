import { ExternalLink, FolderClosed, Settings, User } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { NavList } from '../../../components/molecules/NavList/NavList.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { NavList } from './components/molecules/NavList/NavList.tsx'"
const ICONS = "import { FolderClosed, Settings, User } from 'lucide-react'"
const frame = { width: '100%', maxWidth: '16rem' }
// Os exemplos apontam para páginas reais do site. O "atual" é esta página.
const here = '/components/navlist'
const other = '/components/button'

export function NavListOverviewPage() {
  return (
    <ComponentPage
      name="NavList"
      slug="navlist"
      description="NavList renders a vertical list of navigation links"
      status="Experimental"
      source="src/components/molecules/NavList"
      storybookId="molecules-navlist"
    >
      <p>
        A NavList organizes the links for the current context and shows which view is open. It is usually a sidebar that changes
        the main content. It replaces the old {c('NavItem')} and {c('NavGroup')}.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The list needs a name: an {c('aria-label')}, an {c('aria-labelledby')} or a {c('NavList.Heading')}. An item with {c('to')}{' '}
            is marked as the current page, with {c('aria-current="page"')}, when the route is its own. Use {c('href')} for a plain
            link, and set {c('aria-current')} yourself.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultNavList"
            code={`<NavList aria-label="Main">
  <NavList.Item to="/item-1">Item 1</NavList.Item>
  <NavList.Item to="/item-2">Item 2</NavList.Item>
  <NavList.Item to="/item-3">Item 3</NavList.Item>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Default example">
                <NavList.Item to={here}>Item 1</NavList.Item>
                <NavList.Item to={other}>Item 2</NavList.Item>
                <NavList.Item to={other}>Item 3</NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="groups" title="Grouped items">
          <p>
            {c('NavList.Group')} gathers related items under a title. A group is a list with its own name. To only separate sets
            visually, with no title, use a {c('NavList.Divider')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="GroupedNavList"
            code={`<NavList aria-label="Settings">
  <NavList.Group title="Group 1">
    <NavList.Item to="/item-1a">Item 1A</NavList.Item>
    <NavList.Item to="/item-1b">Item 1B</NavList.Item>
  </NavList.Group>
  <NavList.Group title="Group 2">
    <NavList.Item to="/item-2a">Item 2A</NavList.Item>
    <NavList.Item to="/item-2b">Item 2B</NavList.Item>
  </NavList.Group>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Grouped example">
                <NavList.Group title="Group 1">
                  <NavList.Item to={here}>Item 1A</NavList.Item>
                  <NavList.Item to={other}>Item 1B</NavList.Item>
                </NavList.Group>
                <NavList.Group title="Group 2">
                  <NavList.Item to={other}>Item 2A</NavList.Item>
                  <NavList.Item to={other}>Item 2B</NavList.Item>
                </NavList.Group>
              </NavList>
            </div>
          </CodeExample>
          <CodeExample
            imports={[IMPORT]}
            name="NavListWithDivider"
            code={`<NavList aria-label="Account">
  <NavList.Item to="/profile">Profile</NavList.Item>
  <NavList.Item to="/appearance">Appearance</NavList.Item>
  <NavList.Divider />
  <NavList.Item to="/sessions">Sessions</NavList.Item>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Divider example">
                <NavList.Item to={here}>Profile</NavList.Item>
                <NavList.Item to={other}>Appearance</NavList.Item>
                <NavList.Divider />
                <NavList.Item to={other}>Sessions</NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="heading" title="With a heading">
          <p>
            {c('NavList.Heading')} names the navigation, and the titles of the groups go one level below it: h2, then h3. It is
            the best choice for a settings page. Use {c('as="h3"')} when the page already has an h2 above it. Never h1.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="NavListWithHeading"
            code={`<NavList>
  <NavList.Heading>Settings</NavList.Heading>
  <NavList.Group title="Account">
    <NavList.Item to="/profile">Profile</NavList.Item>
    <NavList.Item to="/appearance">Appearance</NavList.Item>
  </NavList.Group>
  <NavList.Group title="Security">
    <NavList.Item to="/password">Password and authentication</NavList.Item>
    <NavList.Item to="/sessions">Sessions</NavList.Item>
  </NavList.Group>
</NavList>`}
          >
            <div style={frame}>
              <NavList>
                <NavList.Heading>Settings</NavList.Heading>
                <NavList.Group title="Account">
                  <NavList.Item to={here}>Profile</NavList.Item>
                  <NavList.Item to={other}>Appearance</NavList.Item>
                </NavList.Group>
                <NavList.Group title="Security">
                  <NavList.Item to={other}>Password and authentication</NavList.Item>
                  <NavList.Item to={other}>Sessions</NavList.Item>
                </NavList.Group>
              </NavList>
            </div>
          </CodeExample>
          <p>
            With {c('visuallyHidden')}, the heading is hidden to the eye, and still names the navigation for assistive technology.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="NavListWithHiddenHeading"
            code={`<NavList>
  <NavList.Heading visuallyHidden>Settings</NavList.Heading>
  …
</NavList>`}
          >
            <div style={frame}>
              <NavList>
                <NavList.Heading visuallyHidden>Settings</NavList.Heading>
                <NavList.Item to={here}>Profile</NavList.Item>
                <NavList.Item to={other}>Appearance</NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="nested" title="Nested items">
          <p>
            Put a {c('NavList.SubNav')} inside an item to give it children. The item turns into a button that opens and closes
            them, and is no longer a link. It starts open with {c('defaultOpen')}, and opens by itself when the current page is
            one of its children.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="NestedNavList"
            code={`<NavList aria-label="Main">
  <NavList.Item defaultOpen>
    Item 1
    <NavList.SubNav>
      <NavList.Item to="/sub-item-1">Sub item 1</NavList.Item>
      <NavList.Item to="/sub-item-2">Sub item 2</NavList.Item>
    </NavList.SubNav>
  </NavList.Item>
  <NavList.Item to="/item-2">Item 2</NavList.Item>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Nested example">
                <NavList.Item defaultOpen>
                  Item 1
                  <NavList.SubNav>
                    <NavList.Item to={here}>Sub item 1</NavList.Item>
                    <NavList.Item to={other}>Sub item 2</NavList.Item>
                  </NavList.SubNav>
                </NavList.Item>
                <NavList.Item to={other}>Item 2</NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="leading-visuals" title="Leading visuals">
          <p>{c('NavList.LeadingVisual')} puts an icon before the text. Use it in every item or in none.</p>
          <CodeExample
            imports={[IMPORT, ICONS]}
            name="NavListWithLeadingVisuals"
            code={`<NavList aria-label="Main">
  <NavList.Item to="/profile">
    <NavList.LeadingVisual><User /></NavList.LeadingVisual>
    Profile
  </NavList.Item>
  <NavList.Item to="/settings">
    <NavList.LeadingVisual><Settings /></NavList.LeadingVisual>
    Settings
  </NavList.Item>
  <NavList.Item to="/files">
    <NavList.LeadingVisual><FolderClosed /></NavList.LeadingVisual>
    Files
  </NavList.Item>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Leading visuals example">
                <NavList.Item to={here}>
                  <NavList.LeadingVisual><User /></NavList.LeadingVisual>
                  Profile
                </NavList.Item>
                <NavList.Item to={other}>
                  <NavList.LeadingVisual><Settings /></NavList.LeadingVisual>
                  Settings
                </NavList.Item>
                <NavList.Item to={other}>
                  <NavList.LeadingVisual><FolderClosed /></NavList.LeadingVisual>
                  Files
                </NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="trailing-visuals" title="Trailing visuals">
          <p>
            {c('NavList.TrailingVisual')} goes after the text, like the icon of a link that leaves the site. It is decoration, so
            say it in the text too when it matters.
          </p>
          <CodeExample
            imports={[IMPORT, "import { ExternalLink } from 'lucide-react'"]}
            name="NavListWithTrailingVisuals"
            code={`<NavList aria-label="Main">
  <NavList.Item to="/profile">Profile</NavList.Item>
  <NavList.Item href="https://example.com" target="_blank">
    Documentation
    <NavList.TrailingVisual><ExternalLink /></NavList.TrailingVisual>
  </NavList.Item>
</NavList>`}
          >
            <div style={frame}>
              <NavList aria-label="Trailing visuals example">
                <NavList.Item to={here}>Profile</NavList.Item>
                <NavList.Item href="https://example.com">
                  Documentation
                  <NavList.TrailingVisual><ExternalLink /></NavList.TrailingVisual>
                </NavList.Item>
              </NavList>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="navlist-props" title="NavList">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('aria-label'), c('string'), '–', 'Names the navigation. Needed when there is no Heading.'],
              [c('aria-labelledby'), c('string'), '–', 'Names the navigation with a text that is already on the page.'],
              [c('children'), c('ReactNode'), 'Required', 'Heading, Group, Item and Divider.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="heading-props" title="NavList.Heading">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('as'), c("'h2' | 'h3'"), c('h2'), 'The level. The titles of the groups go one below.'],
              [c('visuallyHidden'), c('boolean'), c('false'), 'Hidden to the eye. It still names the navigation.'],
              [c('children'), c('ReactNode'), 'Required', 'The text.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="group-props" title="NavList.Group and NavList.GroupHeading">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('title'), c('string'), '–', 'The title of the group. For a title with more inside, use a GroupHeading.'],
              [c('as'), c("'h2' … 'h6'"), '–', 'On the GroupHeading: overrides the level, which is one below the Heading.'],
              [c('children'), c('ReactNode'), 'Required', 'The Items.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item-props" title="NavList.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('to'), c('string | Partial<Path>'), '–', 'For the router of the app. Marks the item as the current page on its route.'],
              [c('href'), c('string'), '–', 'The URL of a plain link. Ignored when the item has a SubNav.'],
              [c('aria-current'), c("'page' | 'step' | 'location' | 'date' | 'time' | boolean"), '–', 'For an item with href. Only one item is current at a time.'],
              [c('end'), c('boolean'), c('true'), 'Current only on the exact route. Set false to stay current on the pages inside it.'],
              [c('defaultOpen'), c('boolean'), '–', 'With a SubNav, if it starts open.'],
              [c('open'), c('boolean'), '–', 'Controls the open state from outside.'],
              [c('onOpenChange'), c('(open: boolean) => void'), '–', 'Called when the item opens or closes.'],
              [c('children'), c('ReactNode'), 'Required', 'The text, with a LeadingVisual, a TrailingVisual and a SubNav, if any.'],
            ]}
          />
        </DocsSubsection>
        <p>
          {c('NavList.Divider')}, {c('NavList.LeadingVisual')}, {c('NavList.TrailingVisual')} and {c('NavList.SubNav')} take no
          props besides their {c('children')}. The Primer {c('NavList.TrailingAction')}, {c('NavList.GroupExpand')},{' '}
          {c('NavList.Description')} and {c('inactiveText')} are not built yet.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
