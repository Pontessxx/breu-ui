import { Archive, Plus, Search } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Blankslate } from '../../../components/molecules/Blankslate/Blankslate.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

const IMPORT = "import { Blankslate } from './components/molecules/Blankslate/Blankslate.tsx'"
const ICONS = "import { Archive, Plus } from 'lucide-react'"

export function BlankslateOverviewPage() {
  return (
    <ComponentPage
      name="Blankslate"
      slug="blankslate"
      description="Blankslate is used as a placeholder to tell people why content is missing and what to do next"
      status="Experimental"
      source="src/components/molecules/Blankslate"
      storybookId="molecules-blankslate"
    >
      <p>Use it where a list, a table or a page has nothing to show.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <CodeExample imports={[ICONS, IMPORT]} name="NoJobs" code={`<Blankslate>
  <Blankslate.Visual>
    <Archive />
  </Blankslate.Visual>
  <Blankslate.Heading>No jobs yet</Blankslate.Heading>
  <Blankslate.Description>Save a job to follow it from application to offer.</Blankslate.Description>
  <Blankslate.PrimaryAction leadingVisual={Plus}>Add a job</Blankslate.PrimaryAction>
  <Blankslate.SecondaryAction href="#default">Learn about tracking</Blankslate.SecondaryAction>
</Blankslate>`}>
            <Blankslate>
              <Blankslate.Visual>
                <Archive />
              </Blankslate.Visual>
              <Blankslate.Heading as="h3">No jobs yet</Blankslate.Heading>
              <Blankslate.Description>Save a job to follow it from application to offer.</Blankslate.Description>
              <Blankslate.PrimaryAction leadingVisual={Plus}>Add a job</Blankslate.PrimaryAction>
              <Blankslate.SecondaryAction href="#default">Learn about tracking</Blankslate.SecondaryAction>
            </Blankslate>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="border" title="With a border">
          <p>For when there are other things on the screen.</p>
          <CodeExample imports={[IMPORT]} name="BorderedBlankslate" code={`<Blankslate border>…</Blankslate>`}>
            <Blankslate border>
              <Blankslate.Visual>
                <Search />
              </Blankslate.Visual>
              <Blankslate.Heading as="h3">No results for “Remote”</Blankslate.Heading>
              <Blankslate.Description>Try another word, or clear the filter.</Blankslate.Description>
              <Blankslate.PrimaryAction>Clear filter</Blankslate.PrimaryAction>
            </Blankslate>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <p>{c('sm')} fits a panel or a tab. {c('lg')} is for a whole page.</p>
          <CodeExample imports={[IMPORT]} name="BlankslateSizes" code={`<Blankslate size="sm" border>…</Blankslate>
<Blankslate size="lg" border>…</Blankslate>`}>
            <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
              {(['sm', 'lg'] as const).map((size) => (
                <Blankslate key={size} size={size} border>
                  <Blankslate.Visual>
                    <Archive />
                  </Blankslate.Visual>
                  <Blankslate.Heading as="h3">Nothing archived</Blankslate.Heading>
                  <Blankslate.Description>Rejected or closed jobs show up here.</Blankslate.Description>
                </Blankslate>
              ))}
            </div>
          </CodeExample>
        </DocsSubsection>

        <DocsSubsection id="narrow" title="Narrow and spacious">
          <p>{c('narrow')} limits the width. {c('spacious')} adds room above and below.</p>
          <CodeExample imports={[IMPORT]} name="NarrowBlankslate" code={`<Blankslate narrow spacious border>…</Blankslate>`}>
            <Blankslate narrow spacious border>
              <Blankslate.Heading as="h3">Welcome to your jobs</Blankslate.Heading>
              <Blankslate.Description>Everything you save is listed here, newest first.</Blankslate.Description>
              <Blankslate.PrimaryAction href="#narrow">Get started</Blankslate.PrimaryAction>
            </Blankslate>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), c("'sm' | 'md' | 'lg'"), c('md'), 'Blankslate.'],
            [c('border'), c('boolean'), c('false'), 'Blankslate. Adds a border.'],
            [c('narrow'), c('boolean'), c('false'), 'Blankslate. Limits the width.'],
            [c('spacious'), c('boolean'), c('false'), 'Blankslate. More padding.'],
            [c('as'), c("'h1' … 'h6'"), c('h2'), 'Heading. The level in the page.'],
            [c('href'), c('string'), '–', 'PrimaryAction (optional) and SecondaryAction (required).'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
