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
          <p>Five sizes: {c('xs')} 1.25rem, {c('sm')} 1.5rem, {c('md')} 2rem, {c('lg')} 3rem and {c('xl')} 4rem.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarSize" code={`<Avatar alt="Ana Souza" size="xs" />
<Avatar alt="Ana Souza" size="sm" />
<Avatar alt="Ana Souza" size="md" />
<Avatar alt="Ana Souza" size="lg" />
<Avatar alt="Ana Souza" size="xl" />`}>
            <div style={row}>
              <Avatar alt="Ana Souza" size="xs" />
              <Avatar alt="Ana Souza" size="sm" />
              <Avatar alt="Ana Souza" size="md" />
              <Avatar alt="Ana Souza" size="lg" />
              <Avatar alt="Ana Souza" size="xl" />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="border" title="Border">
          <p>
            {c('border')} adds a ring in the color of the page around the avatar. It tells the avatar apart from what is
            behind it, like another avatar or a picture. Inside an {c('AvatarStack')} it is on by default.
          </p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarBorder" code={`<Avatar alt="Ana Souza" border />`}>
            <div style={row}>
              <Avatar alt="Ana Souza" border />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="square" title="Square">
          <p>For what is not a person: a company, a team or a bot.</p>
          <CodeExample imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]} name="AvatarSquare" code={`<Avatar alt="Nubank" size="lg" square />`}>
            <div style={row}>
              <Avatar alt="Nubank" size="lg" square />
            </div>
          </CodeExample>
        </DocsSubsection>
        <DocsSubsection id="colors" title="Colors">
          <p>
            {c('color')} takes any Breu color, by its name without {c('--color-')}, for the background of the initials.{' '}
            {c('textColor')} picks the color of the initials. With {c('color')} alone, the initials use the base color on a{' '}
            {c('-subtle')} background, like {c('info')} on {c('info-subtle')}, then the matching {c('on-')} color when there is one, like {c('on-accent')}, and the page background otherwise. When the picture
            shows, neither is used. The initials are text, so check the contrast: 4.5:1 in both themes.
          </p>
          <CodeExample
            imports={["import { Avatar } from './components/atoms/Avatar/Avatar.tsx'"]}
            name="AvatarColors"
            code={`<Avatar alt="Ana Souza" color="violet-subtle" textColor="violet" />
<Avatar alt="Bruno Lima" color="success-subtle" textColor="success" />
<Avatar alt="Daniel Reis" color="accent" />`}
          >
            <div style={row}>
              <Avatar alt="Ana Souza" color="violet-subtle" textColor="violet" />
              <Avatar alt="Bruno Lima" color="success-subtle" textColor="success" />
              <Avatar alt="Daniel Reis" color="accent" />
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
            [c("size"), c("'xs' | 'sm' | 'md' | 'lg' | 'xl'"), c("md"), "The width and the height."],
            [c("border"), c("boolean"), c("false"), "A ring in the color of the page. In an AvatarStack, true unless you say otherwise."],
            [c("square"), c("boolean"), c("false"), "Square shape."],
            [c('color'), c('ColorToken'), '\u2013', 'Any Breu color, for the background of the initials.'],
            [c('textColor'), c('ColorToken'), '\u2013', 'Any Breu color, for the initials. By default, the base color of a -subtle background, the matching on- color, or the page background.'],
          ]}
        />
      </DocsSection>
    </ComponentPage>
  )
}
