import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { TokenAnatomy } from '../../../components/molecules/TokenAnatomy/TokenAnatomy.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { TokenTable } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import tokensCss from '../../../styles/tokens/tokens.css?raw'

// Prefixo, para que serve e um exemplo. A contagem vem do tokens.css.
const categories = [
  { prefix: 'color', use: 'Semantic colors, one value per theme', example: '--color-accent' },
  { prefix: 'palette', use: 'Raw color values, never used in components', example: '--palette-teal-600' },
  { prefix: 'font', use: 'Font families and width', example: '--font-sans' },
  { prefix: 'font-size', use: 'Text sizes', example: '--font-size-md' },
  { prefix: 'font-weight', use: 'Text weights', example: '--font-weight-strong' },
  { prefix: 'line-height', use: 'Line heights', example: '--line-height-md' },
  { prefix: 'text', use: 'Complete text styles: size, weight, line height and letter spacing', example: '--text-h1-size' },
  { prefix: 'space', use: 'Gaps, padding and margins', example: '--space-md' },
  { prefix: 'radius', use: 'Corner radius', example: '--radius-md' },
  { prefix: 'line-width', use: 'Thickness of lines and borders', example: '--line-width' },
  { prefix: 'control', use: 'Height and inner spacing of clickable controls', example: '--control-md' },
  { prefix: 'icon', use: 'Icon sizes', example: '--icon-sm' },
  { prefix: 'breakpoint', use: 'Screen widths where the layout changes', example: '--breakpoint-md' },
  { prefix: 'container', use: 'Maximum content width', example: '--container-max' },
  { prefix: 'viewport', use: 'Screen ranges for JavaScript', example: '--viewport-narrow' },
  { prefix: 'stack', use: 'Space between stacked items', example: '--stack-gap-normal' },
  { prefix: 'outline', use: 'Keyboard focus ring', example: '--outline-focus-width' },
  { prefix: 'overlay', use: 'Menus, modals and popovers', example: '--overlay-width-md' },
  { prefix: 'duration', use: 'Animation times', example: '--duration-fast' },
  { prefix: 'ease', use: 'Animation curves', example: '--ease-standard' },
]

// Cada token declarado conta para o prefixo mais específico que combina com ele.
const declared = new Set([...tokensCss.matchAll(/^\s*--([a-z0-9-]+):/gm)].map((match) => match[1]))
const byLongestPrefix = [...categories].sort((a, b) => b.prefix.length - a.prefix.length)
const counts = new Map<string, number>()
for (const name of declared) {
  const owner = byLongestPrefix.find(({ prefix }) => name === prefix || name.startsWith(`${prefix}-`))
  if (owner) counts.set(owner.prefix, (counts.get(owner.prefix) ?? 0) + 1)
}

const c = (text: string) => <Code size="md">{text}</Code>

export function TokenNamesPage() {
  return (
    <DocsPage title="Token names" description="How CSS variables are named, so you can guess a name before looking it up">
      <DocsSection id="structure" title="Structure">
        <p>
          Every token is written in lowercase, with words joined by hyphens, in the order <b>category</b>, <b>role</b>, <b>variant</b>.
          There is no brand prefix. Some tokens have fewer parts, because not every category has a role or a variant.
        </p>
        <DocsSubsection id="structure-color" title="Color">
          <TokenAnatomy
            parts={[
              { text: 'color', label: 'Category' },
              { text: 'bg', label: 'Role' },
              { text: 'hover', label: 'Variant' },
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="structure-size" title="Size">
          <TokenAnatomy
            parts={[
              { text: 'space', label: 'Category' },
              { text: 'md', label: 'Variant' },
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="structure-control" title="Control">
          <TokenAnatomy
            parts={[
              { text: 'control', label: 'Category' },
              { text: 'md', label: 'Size' },
              { text: 'padding-inline', label: 'Property' },
              { text: 'normal', label: 'Variant' },
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="layers" title="Layers">
        <p>
          Colors have two layers. Components use only the semantic layer. Never write a hex value or a palette token inside a component.
        </p>
        <DocsTable
          columns={['Layer', 'Prefix', 'Holds', 'Use in components']}
          rows={[
            ['Primitive', c('--palette-*'), 'Raw values. The same in both themes.', 'Never'],
            ['Semantic', c('--color-*'), 'The role of each color, with one value per theme.', 'Always'],
          ]}
        />
        <p>For example, the accent is a different primitive in each theme:</p>
        <TokenTable rows={[{ name: '--color-accent' }, { name: '--color-accent-subtle' }]} />
      </DocsSection>

      <DocsSection id="categories" title="Categories">
        <p>The first word says what kind of value the token holds. The count is read from the token file.</p>
        <DocsTable
          columns={['Prefix', 'Used for', 'Example', 'Tokens']}
          rows={categories.map(({ prefix, use, example }) => [c(`--${prefix}-*`), use, c(example), counts.get(prefix) ?? 0])}
        />
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <p>The last words repeat across categories, so they mean the same thing everywhere.</p>
        <DocsTable
          columns={['Word', 'Meaning', 'Example']}
          rows={[
            ['sm, md, lg, xl', 'The size scale. Only these four steps exist.', c('--control-lg')],
            ['2xs … 5xl', 'Extra steps, only for spacing and text sizes.', c('--space-2xl')],
            ['hover', 'The pointer is over it. One step up from the base.', c('--color-bg-hover')],
            ['press', 'It is being pressed. One step past hover.', c('--color-bg-press')],
            ['subtle', 'A soft tint of the color, for backgrounds.', c('--color-accent-subtle')],
            ['raised', 'A surface above the page.', c('--color-bg-raised')],
            ['secondary, muted, disabled', 'Steps of text hierarchy, from strong to weak.', c('--color-text-muted')],
            ['on', 'Text or icon over a filled color.', c('--color-on-primary')],
            ['condensed, normal, spacious', 'How loose the spacing is.', c('--stack-gap-normal')],
          ]}
        />
      </DocsSection>

      <DocsSection id="usage" title="Usage">
        <p>The same name works in CSS, Sass and Tailwind, so you can move between them without looking anything up.</p>
        <DocsTable
          columns={['CSS', 'Sass', 'Tailwind']}
          rows={[
            [c('--color-bg-hover'), c('breu.color(bg-hover)'), c('bg-bg-hover')],
            [c('--color-accent'), c('breu.color(accent)'), c('text-accent')],
            [c('--space-md'), c('breu.space(md)'), c('p-4')],
            [c('--radius-md'), c('breu.radius(md)'), c('rounded-md')],
            [c('--font-size-md'), c('@include breu.type(body)'), c('text-md')],
            [c('--breakpoint-md'), c('@include breu.above(md)'), c('md:')],
            [c('--control-md'), c('breu.control(md)'), 'Use the variable']
          ]}
        />
        <p>In Tailwind, spacing uses the numeric scale: <b>p-4</b> is <b>--space-md</b>.</p>
      </DocsSection>
    </DocsPage>
  )
}
