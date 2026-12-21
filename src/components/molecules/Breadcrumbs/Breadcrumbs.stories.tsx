import type { Meta, StoryObj } from '@storybook/react-vite'
import { Breadcrumbs } from './Breadcrumbs.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'overflow'),
    inCategory('Accessibility', 'aria-label'),
    noControl('children'),
  ),
  args: { children: null },
} satisfies Meta<typeof Breadcrumbs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item to="/about">About</Breadcrumbs.Item>
      <Breadcrumbs.Item to="/about/team" selected>Team</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
}

export const SingleLevel: Story = {
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item to="/" selected>Home</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
}

/** An item with neither `to` nor `href` becomes text, such as the name of a section that has no page. */
export const WithSection: Story = {
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item to="/">Home</Breadcrumbs.Item>
      <Breadcrumbs.Item>Foundations</Breadcrumbs.Item>
      <Breadcrumbs.Item selected>Colors</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
}

const DEEP = ['Home', 'Products', 'Hardware', 'Keyboards', 'Mechanical', 'Switches', 'Linear switches']
const deep = (overflow: 'wrap' | 'menu' | 'menu-with-root') => (
  <div style={{ width: '22rem', maxWidth: '100%', boxSizing: 'border-box', border: 'var(--line-width) dashed var(--color-border)', padding: '0.5rem' }}>
    <Breadcrumbs overflow={overflow}>
      {DEEP.map((label, index) => (
        <Breadcrumbs.Item key={label} to={`/${index}`} selected={index === DEEP.length - 1}>
          {label}
        </Breadcrumbs.Item>
      ))}
    </Breadcrumbs>
  </div>
)

export const OverflowWrap: Story = { render: () => deep('wrap') }
export const OverflowMenu: Story = { render: () => deep('menu') }
export const OverflowMenuWithRoot: Story = { render: () => deep('menu-with-root') }
