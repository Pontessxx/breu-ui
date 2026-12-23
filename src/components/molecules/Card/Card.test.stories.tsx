import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Card } from './Card.tsx'

const meta = { title: 'Tests/Card' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** `href` makes the heading a regular link, for a page outside the app (like the Storybook). */
export const HeadingWithHrefIsARegularLink: Story = {
  render: () => (
    <Card>
      <Card.Body>
        <Card.Heading href="/storybook/">Storybook</Card.Heading>
        <Card.Description>Every component, live.</Card.Description>
      </Card.Body>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Storybook' })
    await expect(link).toHaveAttribute('href', '/storybook/')
    await expect(link).toHaveClass('card__link')
    // Um link comum: o router não o intercepta e a página inteira muda.
    await expect(link).not.toHaveAttribute('target')
  },
}

/** `to` keeps working: the router link of the app. */
export const HeadingWithToIsARouterLink: Story = {
  render: () => (
    <Card>
      <Card.Body>
        <Card.Heading to="/components">Components</Card.Heading>
      </Card.Body>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Components' })).toHaveAttribute('href', '/components')
  },
}

/** Without `to` or `href`, the heading is plain text and the card is not a link. */
export const HeadingWithoutAddressIsText: Story = {
  render: () => (
    <Card>
      <Card.Body>
        <Card.Heading>Recent transactions</Card.Heading>
      </Card.Body>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('link')).toBeNull()
    await expect(within(canvasElement).getByRole('heading', { name: 'Recent transactions' })).toBeVisible()
  },
}
