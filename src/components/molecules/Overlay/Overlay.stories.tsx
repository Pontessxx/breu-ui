import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Overlay } from './Overlay.tsx'

const meta = { title: 'Molecules/Overlay', component: Overlay } satisfies Meta<typeof Overlay>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false }: { initial?: boolean }) {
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
          width="small"
          trapFocus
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

export const Default: Story = { args: { children: null }, render: () => <Demo /> }
export const Open: Story = { args: { children: null }, render: () => <Demo initial /> }
