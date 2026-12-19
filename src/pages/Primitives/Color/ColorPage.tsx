import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { TokenTable, type TokenRow } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import { semanticGroups } from '../../../foundations/tokens.ts'
import tokensCss from '../../../styles/tokens/tokens.css?raw'

// A paleta é lida do próprio tokens.css, então nunca fica desatualizada.
const palette = new Map<string, TokenRow[]>()
for (const [, hue, step] of tokensCss.matchAll(/--palette-([a-z]+)-(\d+):/g)) {
  palette.set(hue, [...(palette.get(hue) ?? []), { name: `--palette-${hue}-${step}` }])
}

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1)

export function ColorPage() {
  return (
    <DocsPage title="Color" description="An overview of all available color CSS variables">
      <Banner hideTitle>
        <Banner.Title as="h2">Note</Banner.Title>
        <Banner.Description>
          Every semantic color has one value per theme, shown side by side. Palette colors are the same in both.
        </Banner.Description>
      </Banner>

      <DocsSection id="semantic" title="Semantic">
        <p>Components use only these. Each one has a value for the light theme and another for the dark theme.</p>
        {semanticGroups.map((group) => (
          <DocsSubsection key={group.id} id={group.id} title={group.title}>
            <TokenTable rows={group.rows} />
          </DocsSubsection>
        ))}
      </DocsSection>

      <DocsSection id="palette" title="Palette">
        <Banner variant="warning" hideTitle>
          <Banner.Title as="h3">Warning</Banner.Title>
          <Banner.Description>
            Palette colors are raw values and do not change with the theme. Do not use them in components, use the semantic colors above.
          </Banner.Description>
        </Banner>
        {[...palette].map(([hue, rows]) => (
          <DocsSubsection key={hue} id={`palette-${hue}`} title={capitalize(hue)}>
            <TokenTable rows={rows} themes={false} />
          </DocsSubsection>
        ))}
      </DocsSection>
    </DocsPage>
  )
}
