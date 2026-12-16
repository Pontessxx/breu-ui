import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Breadcrumbs } from '../../../components/molecules/Breadcrumbs/Breadcrumbs.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Breadcrumbs } from './components/molecules/Breadcrumbs/Breadcrumbs.tsx'"
const DEEP = ['Home', 'Products', 'Hardware', 'Keyboards', 'Mechanical', 'Switches', 'Linear switches']
const box = { width: '100%', maxWidth: '22rem', padding: '0.5rem', border: 'var(--line-width) dashed var(--color-border)' }

const deepCode = (overflow: string) => `<Breadcrumbs overflow="${overflow}">
  <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/products">Products</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/products/hardware">Hardware</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/products/hardware/keyboards">Keyboards</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/products/hardware/keyboards/mechanical">Mechanical</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/products/hardware/keyboards/mechanical/switches">Switches</Breadcrumbs.Item>
  <Breadcrumbs.Item selected>Linear switches</Breadcrumbs.Item>
</Breadcrumbs>`

function Deep({ overflow }: { overflow: 'wrap' | 'menu' | 'menu-with-root' }) {
  return (
    <div style={box}>
      <Breadcrumbs overflow={overflow}>
        {DEEP.map((label, index) => (
          <Breadcrumbs.Item key={label} to={index === DEEP.length - 1 ? undefined : `/${index}`} selected={index === DEEP.length - 1}>
            {label}
          </Breadcrumbs.Item>
        ))}
      </Breadcrumbs>
    </div>
  )
}

export function BreadcrumbsOverviewPage() {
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
        Breadcrumbs are used on pages that are many levels deep in the hierarchy of a site. They show, and link to, the pages
        above the current one.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            Each level is a {c('Breadcrumbs.Item')}, from the highest to the current page. {c('to')} is for the router of the
            app and {c('href')} is for a plain link. Mark the last one with {c('selected')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultBreadcrumbs"
            code={`<Breadcrumbs>
  <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/about">About</Breadcrumbs.Item>
  <Breadcrumbs.Item to="/about/team" selected>Team</Breadcrumbs.Item>
</Breadcrumbs>`}
          >
            <Breadcrumbs>
              <Breadcrumbs.Item to="/components/breadcrumbs">Home</Breadcrumbs.Item>
              <Breadcrumbs.Item to="/components/breadcrumbs">About</Breadcrumbs.Item>
              <Breadcrumbs.Item to="/components/breadcrumbs" selected>Team</Breadcrumbs.Item>
            </Breadcrumbs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="section" title="A level without a page">
          <p>
            An item with no {c('to')} and no {c('href')} is plain text. Use it for the name of a section that has no page of its
            own.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="BreadcrumbsWithSection"
            code={`<Breadcrumbs>
  <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item>Foundations</Breadcrumbs.Item>
  <Breadcrumbs.Item selected>Colors</Breadcrumbs.Item>
</Breadcrumbs>`}
          >
            <Breadcrumbs>
              <Breadcrumbs.Item to="/components/breadcrumbs">Home</Breadcrumbs.Item>
              <Breadcrumbs.Item>Foundations</Breadcrumbs.Item>
              <Breadcrumbs.Item selected>Colors</Breadcrumbs.Item>
            </Breadcrumbs>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="overflow" title="When the items do not fit">
          <p>
            {c('overflow')} decides what happens. The default is {c('wrap')}: the items break into more lines. The two others
            move items into a {c('…')} menu, and only when they do not fit. The boxes below are 22rem wide, to force it.
          </p>
          <p><b>Wrap</b></p>
          <CodeExample imports={[IMPORT]} name="WrapBreadcrumbs" code={deepCode('wrap')}>
            <Deep overflow="wrap" />
          </CodeExample>
          <p><b>Menu</b></p>
          <p>The first and the last item stay visible. The ones between go to the menu.</p>
          <CodeExample imports={[IMPORT]} name="MenuBreadcrumbs" code={deepCode('menu')}>
            <Deep overflow="menu" />
          </CodeExample>
          <p><b>Menu with root</b></p>
          <p>The first item goes to the menu too. Only the current page stays visible.</p>
          <CodeExample imports={[IMPORT]} name="MenuWithRootBreadcrumbs" code={deepCode('menu-with-root')}>
            <Deep overflow="menu-with-root" />
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="breadcrumbs-props" title="Breadcrumbs">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('Breadcrumbs.Item[]'), 'Required', 'The levels, from the highest to the current page.'],
              [c('overflow'), c("'wrap' | 'menu' | 'menu-with-root'"), c('wrap'), 'What to do when the items do not fit.'],
              [c('aria-label'), c('string'), c('Breadcrumbs'), 'The name of the navigation landmark.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="item-props" title="Breadcrumbs.Item">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('children'), c('string'), 'Required', 'The text. In the overflow menu, only text fits.'],
              [c('to'), c('string | Partial<Path>'), '–', 'The path, for the router of the app.'],
              [c('href'), c('string'), '–', 'The URL of a plain link.'],
              [c('selected'), c('boolean'), c('false'), 'The current page. Sets aria-current="page".'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </ComponentPage>
  )
}
