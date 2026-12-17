import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DoDont } from '../../../components/molecules/DoDont/DoDont.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'
import { Label } from '../../../components/atoms/Label/Label.tsx'

const row = { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' } as const

export function LabelGuidelinesPage() {
  return (
    <ComponentPage
      name="Label"
      slug="label"
      description="Label shows the category or the status of something"
      status="Experimental"
      source="src/components/atoms/Label"
      storybookId="atoms-label"
    >
      <p>Use it for short, fixed information. To remove or click it, use Token.</p>

      <DocsSection id="anatomy" title="Anatomy">
        <ul>
          <li><b>Icon</b> (optional).</li>
          <li><b>Text</b>, one or two words.</li>
        </ul>
      </DocsSection>

      <DocsSection id="use" title="Usage">
        <DoDont
          do="Say the status in words."
          dont="Do not rely on the color."
          doSample={
            <div style={row}>
              <Label variant="success">Paid</Label>
            </div>
          }
          dontSample={
            <div style={row}>
              <Label variant="success">June</Label>
            </div>
          }
        />
      </DocsSection>
    </ComponentPage>
  )
}
