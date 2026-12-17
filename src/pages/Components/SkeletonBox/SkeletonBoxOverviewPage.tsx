import { Code } from '../../../components/atoms/Code/Code.tsx'
import { SkeletonBox } from '../../../components/atoms/SkeletonBox/SkeletonBox.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const IMPORT = "import { SkeletonBox } from './components/atoms/SkeletonBox/SkeletonBox.tsx'"
const c = (text: string) => <Code size="md">{text}</Code>
const wide = { display: 'grid', gap: '0.75rem', width: '100%', maxWidth: '24rem' } as const

export function SkeletonBoxOverviewPage() {
  return (
    <ComponentPage
      name="SkeletonBox"
      slug="skeletonbox"
      description="A placeholder for what is not text or an avatar, like an image"
      status="Experimental"
      source="src/components/atoms/SkeletonBox"
      storybookId="atoms-skeletonbox"
    >
      <p>
        SkeletonBox takes the place of what is not text or an avatar, like a large image.
      </p>

      <DocsSection id="default" title="Default">
        <p>Give it the size of what will come.</p>
        <CodeExample imports={[IMPORT]} name="DefaultSkeletonBox" code={`<SkeletonBox width="12.5rem" height="12.5rem" />`}>
          <div style={wide}>
            <SkeletonBox width="12.5rem" height="12.5rem" />
          </div>
        </CodeExample>
      </DocsSection>

      <DocsSection id="delay" title="Delay">
        <p>{c('delay')} waits before showing, so that a fast load does not flash: {c('short')} is 300ms, {c('long')} 1000ms.</p>
        <CodeExample imports={[IMPORT]} name="DelayedSkeletonBox" code={`<SkeletonBox height="4rem" delay="long" />`}>
          <div style={wide}>
            <SkeletonBox height="4rem" delay="long" />
          </div>
        </CodeExample>
      </DocsSection>


      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('width'), c('string'), '–', 'Any CSS width.'],
            [c('height'), c('string'), c('1rem'), 'Any CSS height.'],
            [c('delay'), c("'short' | 'long' | number"), '–', 'Time before it appears.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>{c('width')} and {c('height')} take CSS strings, not numbers.</p>
      </DocsSection>
    </ComponentPage>
  )
}
