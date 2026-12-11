import { Check, ChevronDown, ChevronRight, CircleCheck, CircleX, Copy, Info, Moon, Search, Settings, Sun, TriangleAlert } from 'lucide-react'
import { Code } from '../../../components/atoms/Code/Code.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { SizeTable } from '../../../components/organisms/SizeTable/SizeTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'
import './IconsPage.scss'

const c = (text: string) => <Code size="md">{text}</Code>

const gallery = [
  { name: 'Check', Icon: Check },
  { name: 'ChevronDown', Icon: ChevronDown },
  { name: 'ChevronRight', Icon: ChevronRight },
  { name: 'CircleCheck', Icon: CircleCheck },
  { name: 'CircleX', Icon: CircleX },
  { name: 'Copy', Icon: Copy },
  { name: 'Info', Icon: Info },
  { name: 'Moon', Icon: Moon },
  { name: 'Search', Icon: Search },
  { name: 'Settings', Icon: Settings },
  { name: 'Sun', Icon: Sun },
  { name: 'TriangleAlert', Icon: TriangleAlert },
]

export function IconsPage() {
  return (
    <DocsPage title="Icons" description="The icon set of Breu, and how to use it in a way that works for everyone">
      <DocsSection id="usage" title="Usage">
        <p>
          Breu uses <b>Lucide</b>, in React through {c('lucide-react')}. Icons are drawn as <b>svg</b> elements. Most of the
          time they are decorative, and the text next to them carries the meaning. In some cases an icon carries the
          meaning itself.
        </p>
        <DocsSubsection id="sizes" title="Sizes">
          <p>Four sizes, from the scale. Never go below 1rem, or the icon blurs on common screens.</p>
          <SizeTable rows={['sm', 'md', 'lg', 'xl'].map((step) => ({ name: `--icon-${step}`, preview: 'icon' as const }))} />
        </DocsSubsection>
        <DocsSubsection id="style" title="Style">
          <DocsTable
            columns={['Property', 'Rule']}
            rows={[
              ['Stroke', 'Always 2, which is the Lucide default. Do not change it.'],
              ['Color', 'Inherited from the text, through currentColor. Do not set a color on the icon.'],
              ['Distance to the label', <>{c('--space-xs')}, which is 0.5rem</>],
              ['Alone', 'An icon without a label needs an accessible name. See Markup.'],
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="gallery" title="Icons in use">
          <p>The icons Breu uses today. Search the full set at lucide.dev.</p>
          <ul className="icons-page__gallery">
            {gallery.map(({ name, Icon }) => (
              <li key={name} className="icons-page__item">
                <Icon size="var(--icon-lg)" aria-hidden="true" />
                <Code size="sm">{name}</Code>
              </li>
            ))}
          </ul>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="markup" title="Markup">
        <DocsSubsection id="decorative" title="Decorative by default">
          <p>
            An icon next to a text label is decorative: the text already says it. Hide it from screen readers. Lucide does
            this for you, and sets {c('aria-hidden="true"')} on every icon that has no label.
          </p>
          <ul>
            <li>The svg has {c('aria-hidden="true"')}.</li>
            <li>The svg is not focusable. It never gets a tab index.</li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="contentful" title="Contentful">
          <p>
            When an icon carries information alone, like a status mark that has no text, it works as an image. Give it a
            name with {c('aria-label')}. Lucide then removes the aria-hidden by itself.
          </p>
          <ul>
            <li>
              The svg has an {c('aria-label')} with a short description, like {c('"Saved"')}.
            </li>
            <li>The label says what the icon means, not what it looks like.</li>
          </ul>
        </DocsSubsection>
        <DocsSubsection id="interactive" title="Within an interactive element">
          <p>
            When an icon is the only content of a button or a link, the name belongs to the control. Put the{' '}
            {c('aria-label')} on the button, and keep the icon decorative.
          </p>
          <ul>
            <li>The button has an {c('aria-label')}, like {c('"Copy"')}.</li>
            <li>The icon inside stays hidden from screen readers.</li>
          </ul>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="props" title="Props">
        <p>These props of {c('lucide-react')} are the ones Breu uses.</p>
        <DocsTable
          columns={['Name', 'Type', 'Default', 'Description']}
          rows={[
            [c('size'), 'string | number', 'Same as --icon-lg', <>Width and height. Use a size token: {c('var(--icon-md)')}.</>],
            [c('color'), 'string', 'currentColor', 'Icon color. Leave it alone, so the icon follows the text.'],
            [c('strokeWidth'), 'number', '2', 'Line thickness. Keep the default.'],
            [c('aria-label'), 'string', 'none', 'The accessible name, only for an icon that carries meaning alone.'],
          ]}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't">
        <DocsTable
          columns={['Do', "Don't"]}
          rows={[
            [<>Size with a token: {c('size="var(--icon-md)"')}</>, <>Type a number: {c('size={18}')}</>],
            ['Let the icon follow the text color', 'Paint an icon with a palette color or a hex value'],
            ['Put the aria-label on the button that holds an icon', 'Leave an icon-only button without a name'],
            ['Keep an icon at 1rem or more', 'Use an icon smaller than 1rem'],
          ]}
        />
      </DocsSection>
    </DocsPage>
  )
}
