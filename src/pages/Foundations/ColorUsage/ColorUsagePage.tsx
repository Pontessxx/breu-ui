import { Code } from '../../../components/atoms/Code/Code.tsx'
import { Banner } from '../../../components/molecules/Banner/Banner.tsx'
import { DocsSection, DocsSubsection } from '../../../components/molecules/DocsSection/DocsSection.tsx'
import { DocsTable } from '../../../components/organisms/DocsTable/DocsTable.tsx'
import { TokenTable } from '../../../components/organisms/TokenTable/TokenTable.tsx'
import { DocsPage } from '../../../components/templates/DocsPage/DocsPage.tsx'

const c = (text: string) => <Code size="md">{text}</Code>

export function ColorUsagePage() {
  return (
    <DocsPage title="Color usage" description="How color works in Breu: modes, tokens, and which color to pick for each job">
      <DocsSection id="overview" title="Overview">
        <p>
          Breu has a light and a dark mode. Every pattern has to work in both, so a component never picks a color by
          its value. It picks a role, and the role has one value per mode.
        </p>
        <DocsSubsection id="color-modes" title="Color modes">
          <p>
            The mode is set by <b>data-theme</b> on the <b>html</b> element, with the values <b>light</b> and <b>dark</b>.
            The dark mode is near-black. The light mode uses the same near-black as its action color.
          </p>
        </DocsSubsection>
        <DocsSubsection id="color-tokens" title="Color tokens">
          <p>
            Tokens are CSS variables. They keep the system consistent and make theming possible: the name stays the
            same, and the value changes with the mode. Here <b>--color-bg</b> is the page background and{' '}
            <b>--color-text</b> is the default text.
          </p>
          <TokenTable rows={[{ name: '--color-bg' }, { name: '--color-text', sample: 'text' }]} />
        </DocsSubsection>
        <DocsSubsection id="token-layers" title="Token layers">
          <DocsTable
            columns={['Layer', 'Prefix', 'Holds', 'Use in components']}
            rows={[
              ['Primitive', c('--palette-*'), 'Raw values. The same in both modes. Only used to build semantic tokens.', 'Never'],
              ['Semantic', c('--color-*'), 'The role of each color, with one value per mode.', 'Always'],
            ]}
          />
          <Banner variant="warning">
            <Banner.Title as="h3">No hex values</Banner.Title>
            <Banner.Description>
              Never write a hex value or a palette token inside a component. The color would not change with the mode.
            </Banner.Description>
          </Banner>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="neutral-colors" title="Neutral colors">
        <p>
          Neutrals build the structure of every screen: surfaces, lines and text. Most of the interface is neutral, and
          color is kept for things that have a function.
        </p>
        <DocsSubsection id="background" title="Background">
          <p>
            <b>bg</b> is the page. <b>bg-subtle</b> is a quiet area inside it. <b>bg-raised</b> is a surface above the
            page, like a card or a menu. <b>hover</b> and <b>press</b> are the two steps of a control that is being used.
          </p>
          <TokenTable
            rows={[
              { name: '--color-bg' },
              { name: '--color-bg-subtle' },
              { name: '--color-bg-raised' },
              { name: '--color-bg-hover' },
              { name: '--color-bg-press' },
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="borders" title="Borders and dividers">
          <p>
            <b>border</b> is for dividers and the edges of cards. <b>border-control</b> is for the edge of fields and
            other controls, so it is stronger: it keeps at least 3:1 against the background. <b>track</b> is the empty
            rail of a switch or a progress bar.
          </p>
          <TokenTable rows={[{ name: '--color-border' }, { name: '--color-border-control' }, { name: '--color-track' }]} />
          <Banner hideTitle>
            <Banner.Title as="h3">Note</Banner.Title>
            <Banner.Description>
              The off state of the switch is the one accepted exception to the contrast rule. That is why a switch always
              has a label next to it.
            </Banner.Description>
          </Banner>
        </DocsSubsection>
        <DocsSubsection id="text-and-icons" title="Text and icons">
          <p>
            Text goes from strong to weak: <b>text</b>, <b>text-secondary</b>, <b>text-muted</b>, <b>text-disabled</b>.
            Icons take the color of the text next to them. Text, accent and feedback colors keep at least 4.5:1 against
            their own background, in both modes.
          </p>
          <TokenTable
            rows={[
              { name: '--color-text', sample: 'text' },
              { name: '--color-text-secondary', sample: 'text' },
              { name: '--color-text-muted', sample: 'text' },
              { name: '--color-text-disabled', sample: 'text' },
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="action-and-accent" title="Action and accent">
        <DocsSubsection id="primary" title="Primary">
          <p>
            The main action of the screen. It is near-black in light mode and white in dark mode. Text and icons over it
            use <b>on-primary</b>. Its hover and press steps turn teal.
          </p>
          <TokenTable
            rows={[
              { name: '--color-primary' },
              { name: '--color-primary-hover' },
              { name: '--color-primary-press' },
              { name: '--color-on-primary', sample: 'text' },
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="accent" title="Accent">
          <p>
            Teal is only an accent. Use it for links, keyboard focus, the active item and selection. It is never the
            color of the main action. A tinted background uses <b>accent-subtle</b>, and text over a filled accent uses{' '}
            <b>on-accent</b>.
          </p>
          <TokenTable
            rows={[
              { name: '--color-accent', sample: 'text' },
              { name: '--color-accent-hover', sample: 'text' },
              { name: '--color-accent-subtle' },
              { name: '--color-on-accent', sample: 'text' },
            ]}
          />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="feedback-colors" title="Feedback colors">
        <p>
          Feedback colors tell the result of an action: success, warning, danger and info. Each has a solid color, for
          text and icons, and a <b>subtle</b> tint, for the background. Use them together to give a message soft emphasis.
          Never use color alone: add text or an icon.
        </p>
        <Banner variant="success" hideTitle>
          <Banner.Title as="h3">Success</Banner.Title>
          <Banner.Description>
            Saved. The solid color on the icon and the subtle tint behind it.
          </Banner.Description>
        </Banner>
        <Banner variant="warning" hideTitle>
          <Banner.Title as="h3">Warning</Banner.Title>
          <Banner.Description>
            Careful. This action changes data that is already published.
          </Banner.Description>
        </Banner>
        <Banner variant="critical" hideTitle>
          <Banner.Title as="h3">Error</Banner.Title>
          <Banner.Description>
            Error. The file could not be sent.
          </Banner.Description>
        </Banner>
        <Banner hideTitle>
          <Banner.Title as="h3">Note</Banner.Title>
          <Banner.Description>
            For your information. Nothing needs to be done.
          </Banner.Description>
        </Banner>
        <DocsSubsection id="success" title="Success">
          <TokenTable rows={[{ name: '--color-success', sample: 'text' }, { name: '--color-success-hover', sample: 'text' }, { name: '--color-success-subtle' }]} />
        </DocsSubsection>
        <DocsSubsection id="warning" title="Warning">
          <TokenTable rows={[{ name: '--color-warning', sample: 'text' }, { name: '--color-warning-subtle' }]} />
        </DocsSubsection>
        <DocsSubsection id="danger" title="Danger">
          <p>Danger has hover and press steps, because it can be a button. Success has a hover step, for the switch.</p>
          <TokenTable
            rows={[
              { name: '--color-danger', sample: 'text' },
              { name: '--color-danger-hover', sample: 'text' },
              { name: '--color-danger-press', sample: 'text' },
              { name: '--color-danger-subtle' },
            ]}
          />
        </DocsSubsection>
        <DocsSubsection id="info" title="Info">
          <TokenTable rows={[{ name: '--color-info', sample: 'text' }, { name: '--color-info-subtle' }]} />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="chart-colors" title="Chart colors">
        <p>
          Charts use six colors, always in the same order. Income is green and expense is red. Every chart has a legend,
          a label on each series and a single axis. See the full list on the Color page.
        </p>
        <TokenTable
          rows={[
            { name: '--color-chart-1' },
            { name: '--color-chart-2' },
            { name: '--color-chart-3' },
            { name: '--color-chart-4' },
            { name: '--color-chart-5' },
            { name: '--color-chart-6' },
            { name: '--color-chart-income' },
            { name: '--color-chart-expense' },
          ]}
        />
      </DocsSection>

      <DocsSection id="color-roles" title="Color roles">
        <DocsTable
          columns={['Role', 'Tokens', 'Usage']}
          rows={[
            ['Surface', c('bg, bg-subtle, bg-raised'), 'Page, quiet areas, cards and menus'],
            ['Interaction', c('bg-hover, bg-press'), 'A control under the pointer or being pressed'],
            ['Text', c('text, text-secondary, text-muted, text-disabled'), 'Content, from strong to weak'],
            ['Line', c('border, border-control, track'), 'Dividers, control edges and empty rails'],
            ['Primary', c('primary, on-primary'), 'The most important action of the screen'],
            ['Accent', c('accent, accent-subtle, on-accent'), 'Links, focus, the active item and selection'],
            ['Success', c('success, success-hover, success-subtle'), 'A completed or positive result'],
            ['Warning', c('warning, warning-subtle'), 'Something that needs attention'],
            ['Danger', c('danger, danger-subtle'), 'Errors and destructive actions'],
            ['Info', c('info, info-subtle'), 'Neutral information'],
            ['Chart', c('chart-1 … chart-6, chart-income, chart-expense'), 'Data series, in a fixed order'],
          ]}
        />
        <p>
          As a guide, not a strict rule, a screen is about 60% neutral base, 30% structure and 10% color with a function.
        </p>
      </DocsSection>

      <DocsSection id="developers" title="Developers">
        <p>
          Colors are CSS variables with the <b>--color-</b> prefix. Use them directly in CSS, through{' '}
          {c('breu.color(accent)')} in Sass, or through the Tailwind classes. The Token names page shows the three side by side.
        </p>
      </DocsSection>
    </DocsPage>
  )
}
