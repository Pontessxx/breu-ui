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
  <Avatar alt="Ana Souza" size="md" />
  <Avatar alt="Bruno Lima" size="md" />
  <Avatar alt="Carla Dias" size="md" />
  <Avatar alt="Diego Alves" size="md" />
  <Avatar alt="Elisa Rocha" size="md" />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers">
                <Avatar alt="Ana Souza" size="md" />
                <Avatar alt="Bruno Lima" size="md" />
                <Avatar alt="Carla Dias" size="md" />
                <Avatar alt="Diego Alves" size="md" />
                <Avatar alt="Elisa Rocha" size="md" />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="stack" title="Even overlap">
          <p>{c('variant')} stack overlaps all the same.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackStack" code={`<AvatarStack aria-label="Interviewers" variant="stack">
  <Avatar alt="Ana Souza" size="md" />
  <Avatar alt="Bruno Lima" size="md" />
  <Avatar alt="Carla Dias" size="md" />
  <Avatar alt="Diego Alves" size="md" />
  <Avatar alt="Elisa Rocha" size="md" />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" variant="stack">
                <Avatar alt="Ana Souza" size="md" />
                <Avatar alt="Bruno Lima" size="md" />
                <Avatar alt="Carla Dias" size="md" />
                <Avatar alt="Diego Alves" size="md" />
                <Avatar alt="Elisa Rocha" size="md" />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="border" title="Border">
          <p>
            In a stack, each {c('Avatar')} gets a ring in the color of the page, so one is told apart from the next. The ring is
            the {c('border')} prop of the Avatar. Pass {c('border={false}')} on the avatars to drop it, for instance when they
            sit on a surface that is not the page color.
          </p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackBorderless" code={`<AvatarStack aria-label="Interviewers">
  <Avatar alt="Ana Souza" size="md" border={false} />
  <Avatar alt="Bruno Lima" size="md" border={false} />
  <Avatar alt="Carla Dias" size="md" border={false} />
  <Avatar alt="Diego Alves" size="md" border={false} />
  <Avatar alt="Elisa Rocha" size="md" border={false} />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers">
                <Avatar alt="Ana Souza" size="md" border={false} />
                <Avatar alt="Bruno Lima" size="md" border={false} />
                <Avatar alt="Carla Dias" size="md" border={false} />
                <Avatar alt="Diego Alves" size="md" border={false} />
                <Avatar alt="Elisa Rocha" size="md" border={false} />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="square" title="Square">
          <p>For organizations.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackSquare" code={`<AvatarStack aria-label="Interviewers" shape="square">
  <Avatar alt="Ana Souza" size="md" />
  <Avatar alt="Bruno Lima" size="md" />
  <Avatar alt="Carla Dias" size="md" />
  <Avatar alt="Diego Alves" size="md" />
  <Avatar alt="Elisa Rocha" size="md" />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" shape="square">
                <Avatar alt="Ana Souza" size="md" />
                <Avatar alt="Bruno Lima" size="md" />
                <Avatar alt="Carla Dias" size="md" />
                <Avatar alt="Diego Alves" size="md" />
                <Avatar alt="Elisa Rocha" size="md" />
              </AvatarStack>
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="right" title="From the right">
          <p>{c('alignRight')} puts the first one at the right. {c('disableExpand')} keeps it closed.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'", "import { AvatarStack } from './components/molecules/AvatarStack/AvatarStack.tsx'"]} name="AvatarStackRight" code={`<AvatarStack aria-label="Interviewers" alignRight disableExpand>
  <Avatar alt="Ana Souza" size="md" />
  <Avatar alt="Bruno Lima" size="md" />
  <Avatar alt="Carla Dias" size="md" />
  <Avatar alt="Diego Alves" size="md" />
  <Avatar alt="Elisa Rocha" size="md" />
</AvatarStack>`}>
            <div style={row}>
              <AvatarStack aria-label="Interviewers" alignRight disableExpand>
                <Avatar alt="Ana Souza" size="md" />
                <Avatar alt="Bruno Lima" size="md" />
                <Avatar alt="Carla Dias" size="md" />
                <Avatar alt="Diego Alves" size="md" />
                <Avatar alt="Elisa Rocha" size="md" />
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
            [c("size"), c("'xs' | 'sm' | 'md' | 'lg' | 'xl'"), c("Smallest child"), "The size of all the avatars."],
            [c("alignRight"), c("boolean"), c("false"), "Starts at the right."],
            [c("disableExpand"), c("boolean"), c("false"), "Does not open."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
