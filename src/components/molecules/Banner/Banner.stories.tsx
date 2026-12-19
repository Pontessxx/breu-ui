import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Banner, type BannerVariant } from './Banner.tsx'
import { argTypes, inCategory, noControl, textProps } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Banner',
  component: Banner,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children', 'leadingVisual'),
    inCategory('Appearance', 'variant', 'hideTitle', 'layout', 'actionsLayout', 'flush'),
    inCategory('Behavior', 'onDismiss'),
    textProps('leadingVisual'),
    noControl('children', 'onDismiss'),
  ),
  args: { children: null },
  decorators: [(Story) => <div style={{ maxWidth: '40rem' }}><Story /></div>],
} satisfies Meta<typeof Banner>

export default meta
type Story = StoryObj<typeof meta>

const TEXTS: Record<BannerVariant, [string, string]> = {
  info: ['Your board is syncing', 'New applications may take a minute to appear.'],
  success: ['Job moved', 'It is now in the Interview column.'],
  warning: ['Some jobs are hidden', 'A filter is active on this board.'],
  critical: ['The job could not be saved', 'Check your connection and try again.'],
  upsell: ['Track more than one search', 'Upgrade to create extra boards.'],
}

const one = (variant: BannerVariant) => (
  <Banner variant={variant}>
    <Banner.Title>{TEXTS[variant][0]}</Banner.Title>
    <Banner.Description>{TEXTS[variant][1]}</Banner.Description>
  </Banner>
)

function Dismissible() {
  const [shown, setShown] = useState(true)
  if (!shown) return <Button onClick={() => setShown(true)}>Show banner again</Button>
  return (
    <Banner onDismiss={() => setShown(false)}>
      <Banner.Title>Your board is syncing</Banner.Title>
      <Banner.Description>New applications may take a minute to appear.</Banner.Description>
    </Banner>
  )
}

export const Default: Story = {
  args: { variant: 'info' },
  render: (args) => (
    <Banner {...args}>
      <Banner.Title>{TEXTS[args.variant ?? 'info'][0]}</Banner.Title>
      <Banner.Description>{TEXTS[args.variant ?? 'info'][1]}</Banner.Description>
    </Banner>
  ),
}
export const Variants: Story = {
  render: () => <div style={{ display: 'grid', gap: '1rem' }}>{(Object.keys(TEXTS) as BannerVariant[]).map((variant) => <div key={variant}>{one(variant)}</div>)}</div>,
}
export const Dismiss: Story = { render: () => <Dismissible /> }
export const WithActions: Story = {
  render: () => (
    <Banner variant="warning">
      <Banner.Title>Some jobs are hidden</Banner.Title>
      <Banner.Description>A filter is active on this board.</Banner.Description>
      <Banner.PrimaryAction>Clear filter</Banner.PrimaryAction>
      <Banner.SecondaryAction>Learn more</Banner.SecondaryAction>
    </Banner>
  ),
}
export const HiddenTitle: Story = {
  render: () => (
    <Banner hideTitle>
      <Banner.Title>Sync</Banner.Title>
      <Banner.Description>New applications may take a minute to appear.</Banner.Description>
      <Banner.PrimaryAction>Refresh</Banner.PrimaryAction>
    </Banner>
  ),
}
