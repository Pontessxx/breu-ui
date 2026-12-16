import { FolderClosed, User } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { NavList } from '../../../components/molecules/NavList/NavList.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const frame = { width: '100%', maxWidth: '16rem' }
const here = '/components/navlist/guidelines'
const other = '/components/button'

export function NavListGuidelinesPage() {
  return (
    <ComponentPage
      name="NavList"
      slug="navlist"
      description="NavList renders a vertical list of navigation links"
      status="Experimental"
      source="src/components/molecules/NavList"
      storybookId="molecules-navlist"
    >
      <DocsSection id="states" title="States">
        <DocsTable
          columns={['State', 'Description']}
          rows={[
            ['Resting', 'The default, when the item is not the open page.'],
            ['Current', 'The view that is open: a tinted background, teal text and a stronger weight. It does not depend on color alone.'],
            ['Expanded', 'An item with a SubNav, with its children visible and the chevron up.'],
            ['Collapsed', 'An item with a SubNav, with its children hidden and the chevron down.'],
          ]}
        />
        <p>
          The Primer component also has an inactive state (the link is not available) and a loading state (the URL is being
          resolved). They are not built yet.
        </p>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy">
        <p>
          The items of a NavList share their style with the items of an ActionList: the height, the hover and the focus ring are
          the same. What changes is that an item here is always a link.
        </p>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="links" title="Use only links">
          <p>
            Every item goes to a page. For a list that mixes links and actions, use an {c('ActionList')}. An item must never hold
            a button or another clickable element inside it.
          </p>
        </DocsSubsection>

        <DocsSubsection id="visuals" title="Use leading visuals consistently">
          <DoDont
            do="Use an icon on every item, or on none."
            dont="Do not mix items with and without an icon. The text no longer lines up."
            doSample={
              <div style={frame}>
                <NavList aria-label="Do example">
                  <NavList.Item to={here}>
                    <NavList.LeadingVisual><User /></NavList.LeadingVisual>
                    Profile
                  </NavList.Item>
                  <NavList.Item to={other}>
                    <NavList.LeadingVisual><FolderClosed /></NavList.LeadingVisual>
                    Files
                  </NavList.Item>
                </NavList>
              </div>
            }
            dontSample={
              <div style={frame}>
                <NavList aria-label="Dont example">
                  <NavList.Item to={here}>
                    <NavList.LeadingVisual><User /></NavList.LeadingVisual>
                    Profile
                  </NavList.Item>
                  <NavList.Item to={other}>Files</NavList.Item>
                </NavList>
              </div>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="order" title="Put the items in a logical order">
          <p>Group related items, and use a divider where a visual break helps.</p>
          <DoDont
            do="Use a divider only to group sets of items."
            dont="Do not use a divider between every item."
            doSample={
              <div style={frame}>
                <NavList aria-label="Do divider">
                  <NavList.Item to={here}>Profile</NavList.Item>
                  <NavList.Item to={other}>Appearance</NavList.Item>
                  <NavList.Divider />
                  <NavList.Item to={other}>Sessions</NavList.Item>
                </NavList>
              </div>
            }
            dontSample={
              <div style={frame}>
                <NavList aria-label="Dont divider">
                  <NavList.Item to={here}>Profile</NavList.Item>
                  <NavList.Divider />
                  <NavList.Item to={other}>Appearance</NavList.Item>
                  <NavList.Divider />
                  <NavList.Item to={other}>Sessions</NavList.Item>
                </NavList>
              </div>
            }
          />
        </DocsSubsection>

        <DocsSubsection id="name" title="Name the navigation">
          <p>
            Use a {c('NavList.Heading')}: the name is visible, and the titles of the groups follow its level. If the name should
            be only for assistive technology, use {c('visuallyHidden')}.
          </p>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="responsive" title="Responsive layout">
        <p>On a narrow screen, a side navigation turns into a bar or a menu. See the Navigation pattern.</p>
      </DocsSection>
    </ComponentPage>
  )
}
