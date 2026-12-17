import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'
import { LabelGroup } from '../../../components/molecules/LabelGroup/LabelGroup.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export function LabelGroupGuidelinesPage() {
  return (
    <ComponentPage
      name="LabelGroup"
      slug="labelgroup"
      description="LabelGroup lays out related labels and hides what does not fit"
      status="Experimental"
      source="src/components/molecules/LabelGroup"
      storybookId="molecules-labelgroup"
    >
      <p>Use it for a set of Label or Token that belong together.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Labels</b> that share a subject.</li>
          <li><b>+N button</b> when some are hidden.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <DoDont
          do="Group labels of one thing."
          dont="Do not mix status and actions."
          doSample={
            <div style={row}>
              <LabelGroup>
              <Label>Remote</Label>
              <Label>Senior</Label>
              </LabelGroup>
            </div>
          }
          dontSample={
            <div style={row}>
              <LabelGroup>
              <Label variant="danger">Overdue</Label>
              <Label>Click to edit</Label>
              </LabelGroup>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
