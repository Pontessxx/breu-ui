import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Overlay, type OverlayProps } from './Overlay.tsx'
import { argTypes, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Overlay',
  component: Overlay,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'width', 'height', 'maxHeight', 'top', 'left', 'className'),
    inCategory('State', 'visibility'),
    inCategory('Behavior', 'onEscape', 'onClickOutside', 'ignoreClickRefs', 'initialFocusRef', 'returnFocusRef', 'preventFocusOnClose', 'trapFocus', 'modal', 'inPage'),
    inCategory('Accessibility', 'role', 'aria-label', 'aria-labelledby', 'aria-describedby'),
    noControl('onEscape', 'onClickOutside', 'ignoreClickRefs', 'initialFocusRef', 'returnFocusRef', 'children'),
  ),
} satisfies Meta<typeof Overlay>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false, ...props }: { initial?: boolean } & Partial<OverlayProps>) {
  const [open, setOpen] = useState(initial)
  const trigger = useRef<HTMLButtonElement>(null)
  const confirm = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={trigger} onClick={() => setOpen(!open)}>Open overlay</Button>
      {open && (
        <Overlay
          role="dialog"
          aria-label="Confirm the change"
          top={96}
          left={32}
          width="sm"
          trapFocus
          {...props}
          initialFocusRef={confirm}
          returnFocusRef={trigger}
          ignoreClickRefs={[trigger]}
          onEscape={() => setOpen(false)}
          onClickOutside={() => setOpen(false)}
        >
          <div style={{ display: 'grid', gap: '0.75rem', padding: '1rem' }}>
            <p style={{ margin: 0 }}>Apply the change?</p>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button ref={confirm} variant="primary" onClick={() => setOpen(false)}>Apply</Button>
          </div>
        </Overlay>
      )}
    </>
  )
}

export const Default: Story = { args: { children: null }, render: (args) => <Demo {...args} /> }
export const Open: Story = { args: { children: null }, render: () => <Demo initial /> }
