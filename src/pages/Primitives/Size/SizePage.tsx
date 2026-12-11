import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { SizeTable, type SizeRow } from '../../../components/organisms/SizeTable/SizeTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const rows = (prefix: string, steps: string[], preview?: SizeRow['preview']): SizeRow[] =>
  steps.map((step) => ({ name: `--${prefix}-${step}`, preview }))

const scale = ['sm', 'md', 'lg', 'xl']
const names = { sm: 'Small', md: 'Medium', lg: 'Large', xl: 'XLarge' } as const

// Um controle: a altura (--control-md) e o respiro interno (--control-md-*).
const controlRows = (step: keyof typeof names): SizeRow[] => [
  { name: `--control-${step}`, preview: 'tier' },
  { name: `--control-${step}-gap`, preview: 'tier' },
  { name: `--control-${step}-padding-block`, preview: 'tier' },
  { name: `--control-${step}-padding-inline-condensed`, preview: 'tier' },
  { name: `--control-${step}-padding-inline-normal`, preview: 'tier' },
  { name: `--control-${step}-padding-inline-spacious`, preview: 'tier' },
]

export function SizePage() {
  return (
    <DocsPage title="Size" description="An overview of all available size CSS variables">
      <DocsSection id="base" title="Base">
        <p>The spacing scale, on a 0.25rem base. Use it for gaps, padding and margins.</p>
        <SizeTable rows={rows('space', ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'], 'space')} />
      </DocsSection>

      <DocsSection id="border" title="Border">
        <DocsSubsection id="border-size" title="Border size">
          <p>Thin lines take the place of shadows.</p>
          <SizeTable rows={[{ name: '--line-width' }]} />
        </DocsSubsection>
        <DocsSubsection id="border-radius" title="Border radius">
          <p>Cards, fields, tables, menus, modals and toasts use md. Buttons and tags use full, the pill.</p>
          <SizeTable rows={rows('radius', ['sm', 'md', 'full'], 'radius')} />
        </DocsSubsection>
        <DocsSubsection id="outline" title="Outline">
          <p>Keyboard focus is always visible, drawn in the accent color. The focus-ring mixin uses these two.</p>
          <SizeTable
            rows={[
              { name: '--outline-focus-width', preview: 'outline' },
              { name: '--outline-focus-offset', preview: 'outline' },
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="breakpoints" title="Breakpoints">
        <p>Always mobile-first. A media query cannot read a CSS variable, so in Sass use the above() mixin.</p>
        <SizeTable rows={rows('breakpoint', scale)} />
      </DocsSection>

      <DocsSection id="viewport" title="Viewport">
        <p>Screen ranges built from the breakpoints. A media query cannot read these either, so they are for documentation and for matchMedia in JavaScript.</p>
        <SizeTable source={false} rows={rows('viewport', ['narrow', 'regular', 'wide', 'portrait', 'landscape'])} />
      </DocsSection>

      <DocsSection id="layout" title="Layout">
        <DocsSubsection id="stack" title="Stack">
          <p>Space between stacked items, and inside a block. Each one points to a spacing step.</p>
          <SizeTable
            rows={[
              ...rows('stack-gap', ['condensed', 'normal', 'spacious'], 'stack'),
              ...rows('stack-padding', ['condensed', 'normal', 'spacious'], 'stack'),
            ]}
          />
        </DocsSubsection>

        <DocsSubsection id="controls" title="Controls">
          <p>
            Buttons, fields, selects and anything else you click. Each size has a height and its own inner spacing. Below 48rem, small,
            medium and large grow to 2.75rem, the minimum for a finger. The values here are the ones for your current screen width.
          </p>
        </DocsSubsection>
        {scale.map((step) => (
          <DocsSubsection key={step} id={`controls-${step}`} title={`${names[step as keyof typeof names]} control sizes`}>
            <SizeTable rows={controlRows(step as keyof typeof names)} />
          </DocsSubsection>
        ))}

        <DocsSubsection id="icons" title="Icons">
          <p>Lucide icons. Never below 1rem, or they blur on common screens.</p>
          <SizeTable rows={rows('icon', scale, 'icon')} />
        </DocsSubsection>

        <DocsSubsection id="overlay" title="Overlay">
          <p>Menus, modals and popovers. Separated by a line and a darker background, never by a shadow.</p>
          <SizeTable
            rows={[
              { name: '--overlay-radius' },
              { name: '--overlay-padding' },
              { name: '--overlay-offset' },
              ...rows('overlay-width', scale),
              ...rows('overlay-height', scale),
            ]}
          />
        </DocsSubsection>

        <DocsSubsection id="container" title="Container">
          <p>Pages stay within this width. Apps with large tables can use the full width.</p>
          <SizeTable rows={[{ name: '--container-max' }]} />
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
