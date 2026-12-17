import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { Avatar } from '../../../components/atoms/Avatar/Avatar.tsx'
import { AvatarStack } from '../../../components/molecules/AvatarStack/AvatarStack.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export function AvatarStackGuidelinesPage() {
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

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Avatars</b>, the first one on top.</li>
          <li><b>Ring</b> in the page color, to tell them apart.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <DoDont
          do="Use it when space is short, and give it a name."
          dont="Do not stack one person."
          doSample={
            <div style={row}>
              <AvatarStack aria-label="Interviewers">
                <Avatar alt="Ana Souza" size={40} />
                <Avatar alt="Bruno Lima" size={40} />
                <Avatar alt="Carla Dias" size={40} />
                <Avatar alt="Diego Alves" size={40} />
                <Avatar alt="Elisa Rocha" size={40} />
              </AvatarStack>
            </div>
          }
          dontSample={
            <div style={row}>
              <AvatarStack aria-label="Interviewers">
              <Avatar alt="Ana Souza" size={40} />
              </AvatarStack>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
