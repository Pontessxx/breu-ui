import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { ConfirmationDialog, type ConfirmationDialogProps } from './ConfirmationDialog.tsx'
import { useConfirm } from './useConfirm.tsx'

const meta = {
  title: 'Molecules/ConfirmationDialog',
  component: ConfirmationDialog,
  args: { title: 'Delete job?', onClose: () => undefined, children: null },
} satisfies Meta<typeof ConfirmationDialog>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ initial = false, danger = false, ...props }: { initial?: boolean; danger?: boolean } & Partial<ConfirmationDialogProps>) {
  const [open, setOpen] = useState(initial)
  return (
    <>
      <Button variant={danger ? 'danger' : 'secondary'} onClick={() => setOpen(true)}>{danger ? 'Delete job' : 'Archive job'}</Button>
      {open && (
        <ConfirmationDialog
          title={danger ? 'Delete job?' : 'Archive job?'}
          confirmButtonContent={danger ? 'Delete job' : 'Archive job'}
          confirmButtonType={danger ? 'danger' : 'primary'}
          width="small"
          {...props}
          onClose={() => setOpen(false)}
        >
          {danger
            ? 'The Senior Frontend Engineer application and its interview history will be deleted. This can’t be undone.'
            : 'The Senior Frontend Engineer application leaves your board. You can restore it later.'}
        </ConfirmationDialog>
      )}
    </>
  )
}

function WithHook() {
  const confirm = useConfirm()
  const [answer, setAnswer] = useState('Not asked yet')
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
      <Button
        onClick={async () => {
          const ok = await confirm({ title: 'Discard changes?', content: 'You have unsaved changes. They will be lost.', confirmButtonContent: 'Discard changes', confirmButtonType: 'danger' })
          setAnswer(ok ? 'Discarded' : 'Kept')
        }}
      >
        Close editor
      </Button>
      <span>{answer}</span>
    </div>
  )
}

export const Default: Story = { render: () => <Demo /> }
export const Open: Story = { render: () => <Demo initial danger /> }
export const Danger: Story = { render: () => <Demo danger /> }
export const CustomButtons: Story = { render: () => <Demo title="Publish draft?" confirmButtonContent="Publish now" cancelButtonContent="Keep as draft" /> }
export const UseConfirm: Story = { render: () => <WithHook /> }
