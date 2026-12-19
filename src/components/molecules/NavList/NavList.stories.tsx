import type { Meta, StoryObj } from '@storybook/react-vite'
import { ExternalLink, FolderClosed, Settings, User } from 'lucide-react'
import { NavList } from './NavList.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/NavList',
  component: NavList,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Accessibility', 'aria-label', 'aria-labelledby'),
    noControl('children'),
  ),
  args: { children: null, 'aria-label': 'Settings' },
  parameters: { route: '/account/profile' },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: '16rem' }}><Story /></div>],
} satisfies Meta<typeof NavList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Item to="/account/profile">Profile</NavList.Item>
      <NavList.Item to="/account/appearance">Appearance</NavList.Item>
      <NavList.Item to="/account/sessions">Sessions</NavList.Item>
    </NavList>
  ),
}

export const Grouped: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Group title="Account">
        <NavList.Item to="/account/profile">Profile</NavList.Item>
        <NavList.Item to="/account/appearance">Appearance</NavList.Item>
      </NavList.Group>
      <NavList.Group title="Security">
        <NavList.Item to="/account/password">Password</NavList.Item>
        <NavList.Item to="/account/sessions">Sessions</NavList.Item>
      </NavList.Group>
    </NavList>
  ),
}

export const WithHeading: Story = {
  args: { 'aria-label': undefined },
  render: (args) => (
    <NavList {...args}>
      <NavList.Heading>Settings</NavList.Heading>
      <NavList.Group title="Account">
        <NavList.Item to="/account/profile">Profile</NavList.Item>
        <NavList.Item to="/account/appearance">Appearance</NavList.Item>
      </NavList.Group>
    </NavList>
  ),
}

export const WithDivider: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Item to="/account/profile">Profile</NavList.Item>
      <NavList.Item to="/account/appearance">Appearance</NavList.Item>
      <NavList.Divider />
      <NavList.Item to="/account/sessions">Sessions</NavList.Item>
    </NavList>
  ),
}

export const NestedItems: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Item defaultOpen>
        Account
        <NavList.SubNav>
          <NavList.Item to="/account/profile">Profile</NavList.Item>
          <NavList.Item to="/account/appearance">Appearance</NavList.Item>
        </NavList.SubNav>
      </NavList.Item>
      <NavList.Item to="/account/sessions">Sessions</NavList.Item>
    </NavList>
  ),
}

export const LeadingVisuals: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Item to="/account/profile">
        <NavList.LeadingVisual><User /></NavList.LeadingVisual>
        Profile
      </NavList.Item>
      <NavList.Item to="/account/appearance">
        <NavList.LeadingVisual><Settings /></NavList.LeadingVisual>
        Appearance
      </NavList.Item>
      <NavList.Item to="/account/files">
        <NavList.LeadingVisual><FolderClosed /></NavList.LeadingVisual>
        Files
      </NavList.Item>
    </NavList>
  ),
}

export const TrailingVisuals: Story = {
  render: (args) => (
    <NavList {...args}>
      <NavList.Item to="/account/profile">Profile</NavList.Item>
      <NavList.Item href="https://example.com">
        Documentation
        <NavList.TrailingVisual><ExternalLink /></NavList.TrailingVisual>
      </NavList.Item>
    </NavList>
  ),
}
