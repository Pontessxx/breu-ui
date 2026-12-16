import type { Meta, StoryObj } from '@storybook/react-vite'
import { Code, GitPullRequest, Play } from 'lucide-react'
import { UnderlineNav } from './UnderlineNav.tsx'

const meta = {
  title: 'Molecules/UnderlineNav',
  component: UnderlineNav,
  // A rota da story decide qual item é o atual.
  parameters: { route: '/repo' },
  args: { 'aria-label': 'Repository', children: null },
} satisfies Meta<typeof UnderlineNav>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item to="/repo">Code</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/pulls">Pull requests</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/actions">Actions</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/projects">Projects</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/wiki">Wiki</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithCounters: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item href="#code" aria-current="page">Code</UnderlineNav.Item>
      <UnderlineNav.Item href="#issues" counter={12}>Issues</UnderlineNav.Item>
      <UnderlineNav.Item href="#pulls" counter={4}>Pull requests</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithLeadingVisuals: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item to="/repo" leadingVisual={Code}>Code</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/pulls" leadingVisual={GitPullRequest}>Pull requests</UnderlineNav.Item>
      <UnderlineNav.Item to="/repo/actions" leadingVisual={Play}>Actions</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

export const WithLinks: Story = {
  render: (args) => (
    <UnderlineNav {...args}>
      <UnderlineNav.Item href="#code" aria-current="page">Code</UnderlineNav.Item>
      <UnderlineNav.Item href="#pulls">Pull requests</UnderlineNav.Item>
      <UnderlineNav.Item href="#actions">Actions</UnderlineNav.Item>
    </UnderlineNav>
  ),
}

/** Numa caixa estreita, os itens que não cabem vão para o menu "…". */
export const Overflow: Story = {
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <UnderlineNav {...args}>
        <UnderlineNav.Item to="/repo">Code</UnderlineNav.Item>
        <UnderlineNav.Item to="/repo/pulls">Pull requests</UnderlineNav.Item>
        <UnderlineNav.Item to="/repo/actions" counter={4}>Actions</UnderlineNav.Item>
        <UnderlineNav.Item to="/repo/projects">Projects</UnderlineNav.Item>
        <UnderlineNav.Item to="/repo/wiki">Wiki</UnderlineNav.Item>
        <UnderlineNav.Item to="/repo/security">Security</UnderlineNav.Item>
      </UnderlineNav>
    </div>
  ),
}
