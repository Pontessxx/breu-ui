import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { DocsSection, DocsSubsection } from '../../molecules/DocsSection/DocsSection.tsx'
import { DocsPage } from './DocsPage.tsx'

const meta = {
  title: 'Tests/DocsPage',
  parameters: { layout: 'fullscreen', route: '/primitives/color' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** The API section is for lookup: neither it nor its subtitles are listed in "On this page". */
export const IndexLeavesOutTheApiSection: Story = {
  render: () => (
    <DocsPage title="Example" description="A page with an API section.">
      <DocsSection id="examples" title="Examples">
        <DocsSubsection id="basic" title="Basic">
          <p>Content.</p>
        </DocsSubsection>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsSubsection id="options" title="Options">
          <p>Content.</p>
        </DocsSubsection>
      </DocsSection>
      <DocsSection id="related" title="Related">
        <DocsSubsection id="more" title="More">
          <p>Content.</p>
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  ),
  play: async ({ canvasElement }) => {
    const index = within(canvasElement.querySelector<HTMLElement>('nav[aria-label="On this page"]')!)
    // As seções que não são a API continuam listadas.
    await expect(await index.findByRole('link', { name: 'Examples' })).toBeVisible()
    await expect(index.getByRole('link', { name: 'Related' })).toBeVisible()
    // A API e o que está dentro dela não.
    await expect(index.queryByRole('link', { name: 'API' })).not.toBeInTheDocument()
    await expect(index.queryByRole('link', { name: 'Options' })).not.toBeInTheDocument()
    // O título continua na página.
    await expect(within(canvasElement).getByRole('heading', { name: 'API' })).toBeVisible()
  },
}
