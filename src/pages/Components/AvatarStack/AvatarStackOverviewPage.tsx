import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'
import { AvatarStack } from '../../../components/molecules/AvatarStack/AvatarStack.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'center' } as const

export function AvatarStackOverviewPage() {
  return (
    <ComponentPage
      name="AvatarStack"
      slug="avatarstack"
      description="AvatarStack shows several avatars in little space"
      status="Experimental"
      source="src/components/molecules/AvatarStack"
      storybookId="molecules-avatarstack"
    >
      <p>Use it for who takes part in something, when there is no room for a list.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Cascade">
          <p>Up to four show. On hover or focus the stack opens and shows everyone.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackDefault" code={`<AvatarStack aria-label="Interviewers">
  <Avatar alt="Ana Souza" size={40} />
  <Avatar alt="Bruno Lima" size={40} />
  <Avatar alt="Carla Dias" size={40} />
  <Avatar alt="Diego Alves" size={40} />
  <Avatar alt="Elisa Rocha" size={40} />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers">
                <Avatar alt="Ana Souza" size={40} />
                <Avatar alt="Bruno Lima" size={40} />
                <Avatar alt="Carla Dias" size={40} />
                <Avatar alt="Diego Alves" size={40} />
                <Avatar alt="Elisa Rocha" size={40} />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="stack" title="Even overlap">
          <p>{c('variant')} stack overlaps all the same.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackStack" code={`<AvatarStack aria-label="Interviewers" variant="stack">
  <Avatar alt="Ana Souza" size={40} />
  <Avatar alt="Bruno Lima" size={40} />
  <Avatar alt="Carla Dias" size={40} />
  <Avatar alt="Diego Alves" size={40} />
  <Avatar alt="Elisa Rocha" size={40} />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" variant="stack">
                <Avatar alt="Ana Souza" size={40} />
                <Avatar alt="Bruno Lima" size={40} />
                <Avatar alt="Carla Dias" size={40} />
                <Avatar alt="Diego Alves" size={40} />
                <Avatar alt="Elisa Rocha" size={40} />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="square" title="Square">
          <p>For organizations.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackSquare" code={`<AvatarStack aria-label="Interviewers" shape="square">
  <Avatar alt="Ana Souza" size={40} />
  <Avatar alt="Bruno Lima" size={40} />
  <Avatar alt="Carla Dias" size={40} />
  <Avatar alt="Diego Alves" size={40} />
  <Avatar alt="Elisa Rocha" size={40} />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" shape="square">
                <Avatar alt="Ana Souza" size={40} />
                <Avatar alt="Bruno Lima" size={40} />
                <Avatar alt="Carla Dias" size={40} />
                <Avatar alt="Diego Alves" size={40} />
                <Avatar alt="Elisa Rocha" size={40} />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="right" title="From the right">
          <p>{c('alignRight')} puts the first one at the right. {c('disableExpand')} keeps it closed.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackRight" code={`<AvatarStack aria-label="Interviewers" alignRight disableExpand>
  <Avatar alt="Ana Souza" size={40} />
  <Avatar alt="Bruno Lima" size={40} />
  <Avatar alt="Carla Dias" size={40} />
  <Avatar alt="Diego Alves" size={40} />
  <Avatar alt="Elisa Rocha" size={40} />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" alignRight disableExpand>
                <Avatar alt="Ana Souza" size={40} />
                <Avatar alt="Bruno Lima" size={40} />
                <Avatar alt="Carla Dias" size={40} />
                <Avatar alt="Diego Alves" size={40} />
                <Avatar alt="Elisa Rocha" size={40} />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("variant"), c("'cascade' | 'stack'"), c("cascade"), "How they overlap."],
            [c("shape"), c("'circle' | 'square'"), c("circle"), "All avatars."],
            [c("size"), c("number"), c("Smallest child"), "All avatars."],
            [c("alignRight"), c("boolean"), c("false"), "Starts at the right."],
            [c("disableExpand"), c("boolean"), c("false"), "Does not open."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
