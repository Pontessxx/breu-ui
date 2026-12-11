import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { TextSample, type TextStyleName } from '../../../components/molecules/TextSample/TextSample.tsx'
import { SizeTable, type SizeRow } from '../../../components/organisms/SizeTable/SizeTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const textStyles: { id: TextStyleName; title: string; use: string }[] = [
  { id: 'display', title: 'Display', use: 'Page covers and big numbers. Fluid, from 2.5rem to 4.5rem.' },
  { id: 'h1', title: 'Heading 1', use: 'The title of a page. Fluid, from 2rem to 2.75rem.' },
  { id: 'h2', title: 'Heading 2', use: 'Section titles. Fluid, from 1.5rem to 1.75rem.' },
  { id: 'h3', title: 'Heading 3', use: 'Titles inside cards and panels.' },
  { id: 'body-lg', title: 'Body large', use: 'Introductions and lead text.' },
  { id: 'body', title: 'Body', use: 'Default text, tables and fields.' },
  { id: 'body-sm', title: 'Body small', use: 'Captions and notes.' },
  { id: 'label', title: 'Label', use: 'Short uppercase labels, never for sentences.' },
]

const styleRows = (id: TextStyleName): SizeRow[] => [
  { name: `--text-${id}-size`, property: 'Size' },
  { name: `--text-${id}-weight`, property: 'Weight' },
  { name: `--text-${id}-line-height`, property: 'Line height' },
  { name: `--text-${id}-letter-spacing`, property: 'Letter spacing' },
]

export function TypographyPage() {
  return (
    <DocsPage title="Typography" description="An overview of all available typography CSS variables">
      <DocsSection id="font-family" title="Font family">
        <p>Archivo for the whole interface, in a wide width. Geist Mono for code, token names and technical labels.</p>
        <SizeTable
          rows={[
            { name: '--font-sans', preview: 'family', sample: 'Archivo' },
            { name: '--font-mono', preview: 'family', sample: 'Geist Mono' },
            { name: '--font-stretch', preview: 'stretch', sample: 'Archivo' },
          ]}
        />
      </DocsSection>

      <DocsSection id="text-styles" title="Text styles">
        <p>
          Each style is a set of tokens: size, weight, line height and letter spacing. There is no font shorthand token, because the
          shorthand resets the font width. In Sass, use the type() mixin.
        </p>
        {textStyles.map((style) => (
          <DocsSubsection key={style.id} id={`style-${style.id}`} title={style.title}>
            <p>{style.use}</p>
            <TextSample textStyle={style.id} />
            <SizeTable rows={styleRows(style.id)} />
          </DocsSubsection>
        ))}
      </DocsSection>

      <DocsSection id="weight" title="Weight">
        <p>Four weights. Headings are heavy, labels and buttons are strong, table headers and small interface details are medium, everything else is regular.</p>
        <SizeTable
          rows={['regular', 'medium', 'strong', 'heavy'].map((name) => ({
            name: `--font-weight-${name}`,
            preview: 'weight' as const,
            sample: name[0].toUpperCase() + name.slice(1),
          }))}
        />
      </DocsSection>

      <DocsSection id="font-size" title="Font size">
        <p>The smallest step is only for short uppercase labels. The three largest are fluid.</p>
        <SizeTable rows={['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((step) => ({ name: `--font-size-${step}`, preview: 'font' as const }))} />
      </DocsSection>

      <DocsSection id="line-height" title="Line height">
        <p>Fixed steps, always a multiple of 0.25rem. Display and headings use a tighter unitless value.</p>
        <SizeTable rows={['xs', 'sm', 'md', 'lg', 'xl'].map((step) => ({ name: `--line-height-${step}`, preview: 'line' as const }))} />
      </DocsSection>
    </DocsPage>
  )
}
