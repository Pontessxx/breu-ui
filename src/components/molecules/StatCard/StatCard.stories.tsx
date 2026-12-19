import type { Meta, StoryObj } from '@storybook/react-vite'
import { Wallet } from 'lucide-react'
import { StatCard } from './StatCard.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const content = (
  <>
    <StatCard.Label icon={Wallet}>Current balance</StatCard.Label>
    <StatCard.Value>R$18,420</StatCard.Value>
    <StatCard.Delta trend="up" value="+12.4%">
      vs. November
    </StatCard.Delta>
  </>
)

const meta = {
  title: 'Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('State', 'loading'),
    noControl('children'),
  ),
  args: { children: content },
  decorators: [(Story) => <div style={{ width: '16rem' }}><Story /></div>],
} satisfies Meta<typeof StatCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Loading: Story = { args: { loading: true } }
