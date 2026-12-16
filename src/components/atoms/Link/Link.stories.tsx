import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from './Link.tsx'

const meta = { title: 'Atoms/Link', component: Link, args: { href: '#', children: 'Link' } } satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Muted: Story = { args: { muted: true } }
export const External: Story = { args: { href: 'https://example.com', external: true, children: 'Open the docs' } }
export const Router: Story = { args: { href: undefined, to: '/components/button', children: 'Button' } }

export const Inline: Story = {
  render: (args) => (
    <p style={{ maxWidth: '24rem', margin: '0 auto', textAlign: 'center' }}>
      Do not click on this <Link {...args} inline>link</Link> because it goes nowhere.
    </p>
  ),
}
