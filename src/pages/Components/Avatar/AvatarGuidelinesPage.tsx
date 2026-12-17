import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export function AvatarGuidelinesPage() {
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

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Picture or initials</b> of the person or organization.</li>
          <li><b>Shape</b>: circle for people, square for the rest.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <DoDont
          do="Put the name beside it."
          dont="Do not use a circle for a company."
          doSample={
            <div style={row}>
              <span style={row}><Avatar name="Ana Souza" /> Ana Souza</span>
            </div>
          }
          dontSample={
            <div style={row}>
              <Avatar alt="Nubank" />
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
