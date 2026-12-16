import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../atoms/Button/Button.tsx'
import { Popover, type PopoverCaret } from './Popover.tsx'

const meta = { title: 'Molecules/Popover', component: Popover, args: { children: null } } satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Popover relative open>
      <Popover.Content>Popover content</Popover.Content>
    </Popover>
  ),
}

export const Onboarding: Story = {
  render: () => (
    <div style={{ display: 'grid', justifyItems: 'start' }}>
      <Button variant="primary">New job</Button>
      <Popover relative open caret="top-left">
        <Popover.Content width="small" role="dialog" aria-label="New jobs">
          <p style={{ margin: '0 0 0.75rem' }}>Add a job you applied to and track every step.</p>
          <Button size="sm">Got it</Button>
        </Popover.Content>
      </Popover>
    </div>
  ),
}

const CARETS: PopoverCaret[] = ['top', 'bottom', 'left', 'right', 'top-left', 'top-right', 'bottom-left', 'bottom-right', 'left-top', 'left-bottom', 'right-top', 'right-bottom']

export const Carets: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(17rem, 1fr))', gap: '2rem' }}>
      {CARETS.map((caret) => (
        <Popover key={caret} relative open caret={caret}>
          <Popover.Content width="xsmall">{caret}</Popover.Content>
        </Popover>
      ))}
    </div>
  ),
}
