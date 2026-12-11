import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { TextSample } from '../../../components/molecules/TextSample/TextSample.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function TypographyUsagePage() {
  return (
    <DocsPage title="Typography" description="Text sizes, weights and font families used across Breu, and how to use them well">
      <DocsSection id="typographic-styles" title="Typographic styles">
        <DocsSubsection id="overview" title="Overview">
          <p>
            Every text in Breu uses one of eight styles. A style fixes the size, weight, line height and letter spacing
            together, so a screen never mixes values by hand. The full values are on the Typography primitives page.
          </p>
          <ul>
            <li>Sizes are in rem, so the text follows the browser zoom and the reader's own settings.</li>
            <li>Sizes are even numbers, and line heights are multiples of 4, on the same base as the spacing.</li>
            <li>The text styles are tokens: {c('--text-body-size')}, {c('--text-body-weight')}, and so on.</li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="families" title="Font families">
          <DocsTable
            columns={['Family', 'Token', 'Used for']}
            rows={[
              ['Archivo, in 118% width', c('--font-sans'), 'All the interface'],
              ['Geist Mono', c('--font-mono'), 'Code, token names and technical labels'],
            ]}
          />
          <p>
            Numbers that are compared, like prices, dates and table columns, use tabular figures, so every digit has the
            same width.
          </p>
        </DocsSubsection>
        <DocsSubsection id="styles" title="Which style to use">
          <DocsTable
            columns={['Style', 'Use for', 'Sample']}
            rows={[
              ['display', 'The big statement of a page, like the hero', <TextSample key="display" textStyle="display">Breu</TextSample>],
              ['h1', 'The page title. One per page.', <TextSample key="h1" textStyle="h1">Page title</TextSample>],
              ['h2', 'A major section of the page', <TextSample key="h2" textStyle="h2">Section</TextSample>],
              ['h3', 'A subsection or the title of a card', <TextSample key="h3" textStyle="h3">Subsection</TextSample>],
              ['body-lg', 'An introduction, right under the title', <TextSample key="lg" textStyle="body-lg">Introduction text</TextSample>],
              ['body', 'Text, tables and fields. The default.', <TextSample key="b" textStyle="body">Body text</TextSample>],
              ['body-sm', 'Captions and help text', <TextSample key="sm" textStyle="body-sm">Caption text</TextSample>],
              ['label', 'Small labels, in uppercase with wide spacing', <TextSample key="l" textStyle="label">Label</TextSample>],
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="best-practices" title="Best practices">
        <DocsSubsection id="hierarchy" title="Hierarchy">
          <p>
            Build hierarchy with size and weight, not with color. Heavy titles with tight letters come first, regular
            text comes after. Color keeps its job: accent for links and focus, feedback colors for results.
          </p>
          <p>
            Weight has four steps: {c('--font-weight-regular')}, {c('--font-weight-medium')},{' '}
            {c('--font-weight-strong')} and {c('--font-weight-heavy')}. Use only these.
          </p>
        </DocsSubsection>
        <DocsSubsection id="readability" title="Readability">
          <ul>
            <li>
              <b>Line height.</b> Take it from the text style or from {c('--line-height-*')}. Do not type a number.
            </li>
            <li>
              <b>Line length.</b> Keep paragraphs to about 80 characters or fewer. This is a rule of thumb, and some
              cases will differ. A page's content is limited by {c('--container-max')}.
            </li>
            <li>
              <b>Alignment.</b> Text is aligned to the left, with a ragged right edge. Centered, right-aligned and
              justified text are rare, and need a reason.
            </li>
            <li>
              <b>Big values.</b> Archivo in 118% is wide. In large numbers inside cards, stop the line from breaking and
              let the size follow the card.
            </li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="do-and-dont" title="Do and don't">
          <DocsTable
            columns={['Do', "Don't"]}
            rows={[
              [
                <>Use a weight token: {c('font-weight: var(--font-weight-strong)')}</>,
                <>Type a number: {c('font-weight: 700')}</>,
              ],
              [
                'Use a text style, so size, weight and line height come together',
                'Set a size, a weight and a line height by hand for each element',
              ],
              [
                'Use headings in order: h1, then h2, then h3',
                'Change the order of the heading tags to get a look. Style the right tag instead.',
              ],
              ['Use size and weight for emphasis', 'Use color as the only way to show what is important'],
            ]}
          />
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
