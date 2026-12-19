import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef, useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Dialog, type DialogProps } from './Dialog.tsx'
import { argTypes, choices, inCategory, noControl } from '../../../stories/argTypes.ts'

const meta = {
  title: 'Molecules/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  argTypes: argTypes(
    inCategory('Content', 'children'),
    inCategory('Appearance', 'width', 'height', 'position', 'align', 'className'),
    inCategory('Behavior', 'onClose', 'closeOnBackdropClick', 'initialFocusRef', 'returnFocusRef'),
    inCategory('Accessibility', 'role', 'aria-label'),
    choices('position', 'center', 'left', 'right', 'bottom', 'fullscreen'),
    noControl('children', 'onClose', 'initialFocusRef', 'returnFocusRef'),
  ),
  args: { onClose: () => undefined, children: null },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false, subtitle = false, footer = false, long = false, ...props }: {
  initial?: boolean
  subtitle?: boolean
  footer?: boolean
  long?: boolean
} & Partial<DialogProps>) {
  const [open, setOpen] = useState(initial)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <>
      <Button ref={trigger} onClick={() => setOpen(true)}>Open dialog</Button>
      {open && (
        <Dialog {...props} returnFocusRef={trigger} onClose={() => setOpen(false)}>
          <Dialog.Header>
            <Dialog.Title>My dialog</Dialog.Title>
            {subtitle && <Dialog.Subtitle>This subtitle adds context</Dialog.Subtitle>}
          </Dialog.Header>
          <Dialog.Body>
            {long
              ? Array.from({ length: 14 }, (_, index) => <p key={index}>Paragraph {index + 1} of a long body that has to scroll.</p>)
              : <p>Some content.</p>}
          </Dialog.Body>
          {footer && (
            <Dialog.Footer>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Save changes</Button>
            </Dialog.Footer>
          )}
        </Dialog>
      )}
    </>
  )
}

export const Default: Story = { render: (args) => <Demo {...args} /> }
export const Open: Story = { render: () => <Demo initial subtitle footer width="sm" /> }
export const WithSubtitle: Story = { render: () => <Demo subtitle /> }
export const WithFooter: Story = { render: () => <Demo footer /> }
export const ScrollingBody: Story = { render: () => <Demo footer long height="sm" /> }
export const SideSheet: Story = { render: () => <Demo footer position="right" /> }
export const BottomSheetOnNarrow: Story = { render: () => <Demo footer position={{ narrow: 'bottom', regular: 'center' }} /> }
export const Fullscreen: Story = { render: () => <Demo footer position="fullscreen" /> }
