import { useState } from 'react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Button } from '../../../components/atoms/Button/Button.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Banner } from './components/molecules/Banner/Banner.tsx'"
const stack = { display: 'grid', gap: '1rem', width: '100%' } as const

function DismissDemo() {
  const [shown, setShown] = useState(true)
  return (
    <div style={{ width: '100%' }}>
      {shown ? (
        <Banner onDismiss={() => setShown(false)}>
          <Banner.Title as="h3">Your board is syncing</Banner.Title>
          <Banner.Description>New applications may take a minute to appear.</Banner.Description>
        </Banner>
      ) : (
        <Button onClick={() => setShown(true)}>Show banner again</Button>
      )}
    </div>
  )
}

export function BannerOverviewPage() {
  return (
    <ComponentPage
      name="Banner"
      slug="banner"
      description="Banner is used to highlight important information"
      status="Experimental"
      source="src/components/molecules/Banner"
      storybookId="molecules-banner"
    >
      <p>
        A banner is a message about the whole page or about a section: a title, a short text and, when there is something to
        do, up to two actions. It is made from {c('Banner.Title')}, {c('Banner.Description')} and the action parts.
      </p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>
            The default variant is {c('info')}. {c('Banner.Title')} is required. It is a heading: pick the level with{' '}
            {c('as')} (the default is {c('h2')}), so that it fits the page.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="DefaultBanner"
            code={`<Banner>
  <Banner.Title>Your board is syncing</Banner.Title>
  <Banner.Description>New applications may take a minute to appear.</Banner.Description>
</Banner>`}
          >
            <div style={{ width: '100%' }}>
              <Banner>
                <Banner.Title as="h3">Your board is syncing</Banner.Title>
                <Banner.Description>New applications may take a minute to appear.</Banner.Description>
              </Banner>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="variants" title="Variants">
          <p>Choose the variant by what happened. Each one has its own color, icon and region name.</p>
          <CodeExample
            imports={[IMPORT]}
            name="BannerVariants"
            code={`<Banner variant="critical">
  <Banner.Title>The job could not be saved</Banner.Title>
  <Banner.Description>Check your connection and try again.</Banner.Description>
</Banner>
<Banner variant="warning">…</Banner>
<Banner variant="success">…</Banner>
<Banner variant="upsell">…</Banner>`}
          >
            <div style={stack}>
              <Banner variant="critical">
                <Banner.Title as="h3">The job could not be saved</Banner.Title>
                <Banner.Description>Check your connection and try again.</Banner.Description>
              </Banner>
              <Banner variant="warning">
                <Banner.Title as="h3">Some jobs are hidden</Banner.Title>
                <Banner.Description>A filter is active on this board.</Banner.Description>
              </Banner>
              <Banner variant="success">
                <Banner.Title as="h3">Job moved</Banner.Title>
                <Banner.Description>It is now in the Interview column.</Banner.Description>
              </Banner>
              <Banner variant="upsell">
                <Banner.Title as="h3">Track more than one search</Banner.Title>
                <Banner.Description>Upgrade to create extra boards.</Banner.Description>
              </Banner>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="dismiss" title="Dismissible">
          <p>
            With {c('onDismiss')}, the banner has a close button. You decide what happens: hide it, and if it makes sense,
            remember that the person closed it.
          </p>
          <CodeExample
            imports={["import { useState } from 'react'", IMPORT]}
            name="DismissibleBanner"
            setup="const [shown, setShown] = useState(true)"
            code={`{shown && (
  <Banner onDismiss={() => setShown(false)}>
    <Banner.Title>Your board is syncing</Banner.Title>
    <Banner.Description>New applications may take a minute to appear.</Banner.Description>
  </Banner>
)}`}
          >
            <DismissDemo />
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="actions" title="With actions">
          <p>
            {c('Banner.PrimaryAction')} is the recommended action. {c('Banner.SecondaryAction')} supports it, like reading
            more. They take the props of a {c('Button')}.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="BannerWithActions"
            code={`<Banner variant="warning">
  <Banner.Title>Some jobs are hidden</Banner.Title>
  <Banner.Description>A filter is active on this board.</Banner.Description>
  <Banner.PrimaryAction onClick={clearFilter}>Clear filter</Banner.PrimaryAction>
  <Banner.SecondaryAction>Learn more</Banner.SecondaryAction>
</Banner>`}
          >
            <div style={{ width: '100%' }}>
              <Banner variant="warning">
                <Banner.Title as="h3">Some jobs are hidden</Banner.Title>
                <Banner.Description>A filter is active on this board.</Banner.Description>
                <Banner.PrimaryAction>Clear filter</Banner.PrimaryAction>
                <Banner.SecondaryAction>Learn more</Banner.SecondaryAction>
              </Banner>
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="hidden-title" title="Visually hidden title">
          <p>
            When the text is short and enough on its own, {c('hideTitle')} takes the title off the screen. A screen reader
            still finds it among the headings. With one line of text, the actions go beside it when there is room.
          </p>
          <CodeExample
            imports={[IMPORT]}
            name="BannerWithHiddenTitle"
            code={`<Banner hideTitle>
  <Banner.Title>Sync</Banner.Title>
  <Banner.Description>New applications may take a minute to appear.</Banner.Description>
  <Banner.PrimaryAction>Refresh</Banner.PrimaryAction>
</Banner>`}
          >
            <div style={{ width: '100%' }}>
              <Banner hideTitle>
                <Banner.Title as="h3">Sync</Banner.Title>
                <Banner.Description>New applications may take a minute to appear.</Banner.Description>
                <Banner.PrimaryAction>Refresh</Banner.PrimaryAction>
              </Banner>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsSubsection id="banner-props" title="Banner">
          <DocsTable
            columns={['Name', 'Type', 'Default', 'Description']}
            rows={[
              [c('variant'), c("'info' | 'success' | 'warning' | 'critical' | 'upsell'"), c('info'), 'Color, icon and region name.'],
              [c('hideTitle'), c('boolean'), c('false'), 'Hides the title on the screen only.'],
              [c('onDismiss'), c('() => void'), '–', 'Shows the close button.'],
              [c('leadingVisual'), c('ReactNode'), 'Variant icon', 'Another icon. Only for info and upsell.'],
              [c('layout'), c("'default' | 'compact'"), c('default'), 'Compact has less padding.'],
              [c('actionsLayout'), c("'default' | 'inline' | 'stacked'"), c('default'), 'Where the actions go. In narrow spaces they are always below.'],
              [c('flush'), c('boolean'), c('false'), 'No side borders or corners, for dialogs, tables and cards.'],
              [c('aria-label'), c('string'), 'Variant name', 'The name of the region.'],
              [c('ref'), c('Ref<HTMLElement>'), '–', 'To move focus to the banner.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="parts" title="Parts">
          <DocsTable
            columns={['Part', 'Props', 'Description']}
            rows={[
              [c('Banner.Title'), <>{c('as')}: {c("'h2' … 'h6'")}, default {c('h2')}</>, 'The heading. Required.'],
              [c('Banner.Description'), 'Attributes of a div', 'The text.'],
              [c('Banner.PrimaryAction'), 'Props of Button, without variant and size', 'The recommended action.'],
              [c('Banner.SecondaryAction'), 'Props of Button, without variant and size', 'The supporting action.'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>
          Primer also accepts {c('title')}, {c('description')}, {c('primaryAction')} and {c('secondaryAction')} as props. In
          Breu there is one way: the parts, as children. The deprecated {c('icon')} prop was not built.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
