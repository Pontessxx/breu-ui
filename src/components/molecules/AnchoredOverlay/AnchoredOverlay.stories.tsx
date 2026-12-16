import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { AnchoredOverlay, type AnchoredOverlayProps } from './AnchoredOverlay.tsx'

const meta = {
  title: 'Molecules/AnchoredOverlay',
  component: AnchoredOverlay,
  args: { open: false, renderAnchor: null, children: null, 'aria-label': 'Details' },
} satisfies Meta<typeof AnchoredOverlay>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false, ...props }: { initial?: boolean } & Partial<AnchoredOverlayProps>) {
  const [open, setOpen] = useState(initial)
  return (
    <AnchoredOverlay
      aria-label="Details"
      {...props}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      renderAnchor={(anchor) => <Button {...anchor}>Toggle overlay</Button>}
    >
      <div style={{ display: 'grid', gap: '0.75rem', padding: '1rem' }}>
        <span>Anchored overlay content</span>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </div>
    </AnchoredOverlay>
  )
}

export const Default: Story = { render: () => <Demo /> }
export const Open: Story = { render: () => <Demo initial /> }
export const WidthAndHeight: Story = { render: () => <Demo width="small" height="small" /> }
export const CustomPosition: Story = { render: () => <Demo side="outside-right" align="end" anchorOffset={1.25} alignmentOffset={0.25} /> }
