import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function BreadcrumbsAccessibilityPage() {
  return (
    <ComponentPage
      name="Breadcrumbs"
      slug="breadcrumbs"
      description="Breadcrumbs show the current page or context within the site and let people move between levels of the hierarchy"
      status="Experimental"
      source="src/components/molecules/Breadcrumbs"
      storybookId="molecules-breadcrumbs"
    >
      <p>
        Breadcrumbs are a set of links that show where the person is in the site, and let them go back to earlier levels. The last
        item is the current page. It looks different and has {c('aria-current')}, so a screen reader can say which one it is.
      </p>

      <DocsSection id="built-in" title="Built-in accessibility">
        <ul>
          <li>It is a {c('nav')} landmark with the name “Breadcrumbs”. Use {c('aria-label')} to change it, for example when the page has two.</li>
          <li>The items are an {c('ol')}, an ordered list, and each one is a link inside its own {c('li')}.</li>
          <li>The item marked {c('selected')} gets {c('aria-current="page"')}.</li>
          <li>The dividers are hidden from assistive technology.</li>
          <li>With an overflow menu, the button is named “Show more breadcrumbs”, and the menu follows the pattern of the ActionMenu.</li>
          <li>The links have a focus ring, and the text has at least 4.5:1 of contrast.</li>
        </ul>
      </DocsSection>

      <DocsSection id="implementation-requirements" title="Implementation requirements">
        <ul>
          <li>
            <b>Mark the last item as {c('selected')}.</b> It is not automatic: the component does not know which item is the page.
          </li>
          <li>
            <b>Write descriptive link texts.</b> Use the title of the page, the {c('h1')}, or its unique part. If the text is not
            unique, add context. A shorter label is fine when it is still clear, like “Blog post” for the last item.
          </li>
          <li>
            <b>Keep the items as plain text.</b> The overflow menu shows only the text of each item.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="testing" title="How to test">
        <ul>
          <li>Each link has a text that describes where it goes.</li>
          <li>The last item is marked {c('selected')}, so it has {c('aria-current="page"')}.</li>
          <li>The component is a navigation landmark with a name.</li>
          <li>The items are an ordered list.</li>
          <li>
            With an overflow menu, the menu opens with Enter or Space and the arrow keys, and each entry goes to its page. This was
            not tested in a browser yet.
          </li>
        </ul>
      </DocsSection>
    </ComponentPage>
  )
}
