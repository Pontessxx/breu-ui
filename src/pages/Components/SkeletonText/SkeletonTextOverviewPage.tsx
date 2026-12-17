import { Code } from '../../../components/atoms/Code/Code.tsx'
import { SkeletonText } from '../../../components/atoms/SkeletonText/SkeletonText.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const IMPORT = "import { SkeletonText } from './components/atoms/SkeletonText/SkeletonText.tsx'"
const c = (text: string) => <Code size="md">{text}</Code>
const wide = { display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '24rem' } as const
const label = { color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' } as const
const SIZES = ['display', 'titleLarge', 'titleMedium', 'titleSmall', 'bodyLarge', 'bodyMedium', 'bodySmall', 'subtitle'] as const

export function SkeletonTextOverviewPage() {
  return (
    <ComponentPage
      name="SkeletonText"
      slug="skeletontext"
      description="A placeholder for loading text"
      status="Experimental"
      source="src/components/atoms/SkeletonText"
      storybookId="atoms-skeletontext"
    >
      <p>
        SkeletonText takes the place of text that is loading, so that the page does not jump when it arrives.
      </p>

      <DocsSection id="lines" title="Lines">
        <p>One line by default. With more, the last one is shorter.</p>
        <CodeExample imports={[IMPORT]} name="SkeletonTextLines" code={`<SkeletonText />
<SkeletonText lines={3} />`}>
          <div style={wide}>
            <SkeletonText />
            <SkeletonText lines={3} />
          </div>
        </CodeExample>
      </DocsSection>

      <DocsSection id="size" title="Size">
        <p>Match {c('size')} to the text that will replace it.</p>
        <CodeExample imports={[IMPORT]} name="SkeletonTextSizes" code={`<SkeletonText size="titleLarge" />
<SkeletonText size="bodySmall" />`}>
          <div style={wide}>
            {SIZES.map((size) => (
              <div key={size}>
                <span style={label}>{size}</span>
                <SkeletonText size={size} />
              </div>
            ))}
          </div>
        </CodeExample>
      </DocsSection>

      <DocsSection id="max-width" title="Maximum width">
        <p>{c('maxWidth')} keeps the line at a reading width.</p>
        <CodeExample imports={[IMPORT]} name="SkeletonTextMaxWidth" code={`<SkeletonText lines={2} maxWidth="45ch" />`}>
          <div style={wide}>
            <SkeletonText lines={2} maxWidth="45ch" />
          </div>
        </CodeExample>
      </DocsSection>


      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), c("'display' | 'titleLarge' | 'titleMedium' | 'titleSmall' | 'bodyLarge' | 'bodyMedium' | 'bodySmall' | 'subtitle'"), c('bodyMedium'), 'The size of the text being replaced.'],
            [c('lines'), c('number'), c('1'), 'How many lines.'],
            [c('maxWidth'), c('string'), '–', 'Any CSS max-width.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>The size names are the Primer ones, and each uses a step of the Breu type scale.</p>
      </DocsSection>
    </ComponentPage>
  )
}
