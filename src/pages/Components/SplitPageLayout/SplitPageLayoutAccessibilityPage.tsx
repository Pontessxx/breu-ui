import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function SplitPageLayoutAccessibilityPage() {
  return (
    <ComponentPage
      name="SplitPageLayout"
      slug="splitpagelayout"
      description="SplitPageLayout puts a side pane next to the content of a page"
      status="Experimental"
      source="src/components/molecules/SplitPageLayout"
      storybookId="molecules-splitpagelayout"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>The pane is an {c('aside')}, a landmark, and its {c('aria-label')} is required.</li>
          <li>The reading and focus order is the order of the code, also when the columns stack. Nothing is reordered with CSS.</li>
          <li>
            The handle of a resizable pane is a {c('separator')} that can be focused, with {c('aria-valuenow')},{' '}
            {c('aria-valuemin')}, {c('aria-valuemax')} and {c('aria-valuetext')} in rem.
          </li>
          <li>Resizing does not depend on the pointer: the handle works with the keyboard.</li>
        </ul>
        <DocsTable
          columns={['Key on the handle', 'What it does']}
          rows={[
            [c('Arrow keys'), 'Change the width by 1rem, toward the side the key points to.'],
            [c('Shift + arrow'), 'Change by 5rem.'],
            [c('Home / End'), 'Go to the minimum (12rem) or the maximum (40rem, or less when the content needs the room).'],
            [c('Enter'), 'Go back to the width the pane had when it appeared. Double click does the same.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name each pane</b> with something that tells it apart from the other landmarks, like “Sections” or “Filters”.</li>
          <li><b>Use {c('as="nav"')}</b> when the pane is a list of links, and give the nav a name that is not repeated on the page.</li>
          <li><b>Write the content in the order it should be read.</b> The code order is the screen order.</li>
          <li><b>Do not repeat {c('main')}.</b> If the page already has one, keep the Content as a {c('div')}.</li>
          <li><b>Do not rely on the resize.</b> Everything in the pane must be readable at its default width.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <ul>
          <li>The component has not been tested with a screen reader or on a touch device.</li>
          <li>The keyboard and the pointer were checked in a browser. Right-to-left layouts were not.</li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
