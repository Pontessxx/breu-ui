import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'
import { CodeExample } from '../../../components/molecules/CodeExample/CodeExample.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>
const row = { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'center' } as const

export function AvatarOverviewPage() {
  return (
    <ComponentPage
      name="Avatar"
      slug="avatar"
      description="Avatar is an image that represents a person or an organization"
      status="Experimental"
      source="src/components/atoms/Avatar"
      storybookId="atoms-avatar"
    >
      <p>Use it next to a name. Without a picture it shows the initials.</p>

      <DocsSection id="examples" title="React examples">
        <DocsSubsection id="default" title="Default">
          <p>Without {c('src')}, or if the picture fails, the initials of the name show.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarDefault" code={`<Avatar alt="Ana Souza" />`}>
            <div style={row}>
              <Avatar alt="Ana Souza" />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="size" title="Size">
          <p>The Primer scale: 16 to 64.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarSize" code={`<Avatar alt="Ana Souza" size={24} />
<Avatar alt="Ana Souza" size={32} />
<Avatar alt="Ana Souza" size={48} />
<Avatar alt="Ana Souza" size={64} />`}>
            <div style={row}>
              <Avatar alt="Ana Souza" size={24} />
              <Avatar alt="Ana Souza" size={32} />
              <Avatar alt="Ana Souza" size={48} />
              <Avatar alt="Ana Souza" size={64} />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="square" title="Square">
          <p>For what is not a person: a company, a team or a bot.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarSquare" code={`<Avatar alt="Nubank" size={48} square />`}>
            <div style={row}>
              <Avatar alt="Nubank" size={48} square />
            </div>
          </CodeExample>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c("src"), c("string"), "\u2013", "The picture."],
            [c("alt"), c("string"), c("''"), "The name, when it is not written beside."],
            [c("name"), c("string"), "\u2013", "For the initials, when alt is empty."],
            [c("size"), c("number"), c("28"), "16 is 1rem."],
            [c("square"), c("boolean"), c("false"), "Square shape."],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
