import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { TokenTable, type TokenRow } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import tokensCss from '../../../styles/tokens/tokens.css?raw'

const color = (names: string[], sample?: TokenRow['sample']): TokenRow[] =>
  names.map((name) => ({ name: `--color-${name}`, sample }))

const semanticGroups = [
  { id: 'backgrounds', title: 'Backgrounds', rows: color(['bg', 'bg-subtle', 'bg-raised', 'bg-hover', 'bg-press']) },
  { id: 'text', title: 'Text', rows: color(['text', 'text-secondary', 'text-muted', 'text-disabled'], 'text') },
  { id: 'borders', title: 'Borders', rows: color(['border', 'border-control', 'track']) },
  { id: 'primary', title: 'Primary action', rows: color(['primary', 'primary-hover', 'primary-press', 'on-primary']) },
  { id: 'accent', title: 'Accent', rows: color(['accent', 'accent-hover', 'accent-subtle', 'on-accent']) },
  {
    id: 'feedback',
    title: 'Feedback',
    rows: color([
      'success', 'success-hover', 'success-subtle', 'warning', 'warning-subtle',
      'danger', 'danger-hover', 'danger-press', 'danger-subtle', 'info', 'info-subtle',
    ]),
  },
  {
    id: 'charts',
    title: 'Charts',
    rows: color([
      'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6',
      'chart-income', 'chart-expense', 'chart-other', 'chart-grid', 'chart-axis',
    ]),
  },
  { id: 'overlay', title: 'Overlay', rows: color(['scrim']) },
]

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
        <Banner.Title as="h3">Note</Banner.Title>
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
