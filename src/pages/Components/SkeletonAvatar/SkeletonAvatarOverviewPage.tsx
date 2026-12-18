import { Code } from '../../../components/atoms/Code/Code.tsx'
import { SkeletonAvatar } from '../../../components/atoms/SkeletonAvatar/SkeletonAvatar.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const IMPORT = "import { SkeletonAvatar } from './components/atoms/SkeletonAvatar/SkeletonAvatar.tsx'"
const c = (text: string) => <Code size="md">{text}</Code>

export function SkeletonAvatarOverviewPage() {
  return (
    <ComponentPage
      name="SkeletonAvatar"
      slug="skeletonavatar"
      description="A placeholder for a loading avatar"
      status="Experimental"
      source="src/components/atoms/SkeletonAvatar"
      storybookId="atoms-skeletonavatar"
    >
      <p>
        SkeletonAvatar takes the place of an avatar that is loading.
      </p>

      <DocsSection id="default" title="Default">
        <p>A small circle.</p>
        <CodeExample imports={[IMPORT]} name="DefaultSkeletonAvatar" code={`<SkeletonAvatar />`}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <SkeletonAvatar />
          </div>
        </CodeExample>
      </DocsSection>

      <DocsSection id="size" title="Custom size">
        <p>{c('size')} is any CSS length.</p>
        <CodeExample imports={[IMPORT]} name="SkeletonAvatarSize" code={`<SkeletonAvatar size="3rem" />`}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <SkeletonAvatar size="3rem" />
          </div>
        </CodeExample>
      </DocsSection>

      <DocsSection id="square" title="Square">
        <p>For what is not a person, like a company.</p>
        <CodeExample imports={[IMPORT]} name="SquareSkeletonAvatar" code={`<SkeletonAvatar size="3rem" square />`}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <SkeletonAvatar size="3rem" square />
          </div>
        </CodeExample>
      </DocsSection>


      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), c('string'), c('1.25rem'), 'Width and height.'],
            [c('square'), c('boolean'), c('false'), 'A square in place of a circle.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="differences" title="Differences from Primer">
        <p>{c('size')} is a CSS length in rem, not a number of pixels, and does not take a responsive value. To stand in for an {c('Avatar')}, pass its size in rem: {c('md')} is {c('2rem')}, {c('lg')} is {c('3rem')}.</p>
      </DocsSection>
    </ComponentPage>
  )
}
