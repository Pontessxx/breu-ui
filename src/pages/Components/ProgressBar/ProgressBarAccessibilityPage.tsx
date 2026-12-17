import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { ComponentPage } from '../../../components/templates/ComponentPage/ComponentPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ProgressBarAccessibilityPage() {
  return (
    <ComponentPage
      name="ProgressBar"
      slug="progressbar"
      description="A simple chart to show how complete something is, or the parts of a whole"
      status="Experimental"
      source="src/components/atoms/ProgressBar"
      storybookId="atoms-progressbar"
    >
      <DocsSection id="built-in" title="Built into the component">
        <ul>
          <li>{c('role="progressbar"')} with {c('aria-valuemin')}, {c('aria-valuemax')} and {c('aria-valuenow')}.</li>
          <li>It does not take focus: it only informs.</li>
          <li>It stays visible in the forced colors mode of the system.</li>
          <li>The animation stops with reduced motion.</li>
        </ul>
      </DocsSection>

      <DocsSection id="your-part" title="What you have to do">
        <ul>
          <li><b>Name the bar</b> with {c('aria-label')}, or {c('aria-labelledby')} pointing at visible text.</li>
          <li><b>With several parts, pass {c('aria-valuenow')}</b> and describe all the parts in the name.</li>
          <li><b>Do not rely on color.</b> Each part needs a label in a legend.</li>
          <li><b>Do not repeat</b> what the text beside the bar already says.</li>
          <li><b>Announce the end</b> of a long task in a live region, or with a message. The bar does not announce changes.</li>
        </ul>
      </DocsSection>

      <DocsSection id="not-verified" title="Not verified yet">
        <p>
          The contrast between the colors of neighbouring parts, which should be at least 3:1, was not measured. A thin line
          of the track color separates them. The component has not been tested with NVDA, JAWS or VoiceOver.
        </p>
      </DocsSection>
    </ComponentPage>
  )
}
