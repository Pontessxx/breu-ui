import { useRef, type ReactNode } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Dialog, type DialogProps } from '../Dialog/Dialog.tsx'

export type ConfirmationGesture = 'confirm' | 'cancel' | 'close-button' | 'escape' | 'backdrop'

export type ConfirmationDialogProps = {
  /** A short, specific question, in about five words or fewer: "Delete account?", not "Are you sure?". */
  title: ReactNode
  /** The body: what happens, and what is affected. Give the context needed to decide. */
  children: ReactNode
  /** Called when the dialog asks to close. The argument says how: only `confirm` is a yes. */
  onClose: (gesture: ConfirmationGesture) => void
  /** The text of the confirm button. It says what happens, with a verb: "Delete account", not "Yes". Defaults to "OK". */
  confirmButtonContent?: ReactNode
  /** The text of the cancel button. Defaults to "Cancel". */
  cancelButtonContent?: ReactNode
  /** The style of the confirm button. `danger` for what deletes or cannot be undone. Defaults to `primary`. */
  confirmButtonType?: 'primary' | 'danger' | 'normal'
  /** Who receives focus on open. Defaults to the confirm button, or the cancel one when the type is `danger`. Rarely change it. */
  overrideButtonFocus?: 'confirm' | 'cancel'
  /** Width of the dialog, the same options as `Dialog`. */
  width?: DialogProps['width']
  /** Height of the dialog, the same options as `Dialog`. */
  height?: DialogProps['height']
  /** Extra class for the dialog. */
  className?: string
}

/**
 * Asks for confirmation of an important action or one that cannot be undone. It is a `Dialog` with the `alertdialog` role, a title,
 * a text and two buttons. With `danger`, focus opens on the cancel button: pressing Enter without thinking deletes nothing.
 */
export function ConfirmationDialog({
  title,
  children,
  onClose,
  confirmButtonContent = 'OK',
  cancelButtonContent = 'Cancel',
  confirmButtonType = 'primary',
  overrideButtonFocus,
  width,
  height,
  className,
}: ConfirmationDialogProps) {
  const confirm = useRef<HTMLButtonElement>(null)
  const cancel = useRef<HTMLButtonElement>(null)
  const focusCancel = (overrideButtonFocus ?? (confirmButtonType === 'danger' ? 'cancel' : 'confirm')) === 'cancel'

  return (
    <Dialog
      role="alertdialog"
      width={width}
      height={height}
      className={className}
      initialFocusRef={focusCancel ? cancel : confirm}
      onClose={(gesture) => onClose(gesture)}
    >
      <Dialog.Header>
        <Dialog.Title>{title}</Dialog.Title>
      </Dialog.Header>
      <Dialog.Body>{children}</Dialog.Body>
      <Dialog.Footer>
        <Button ref={cancel} onClick={() => onClose('cancel')}>
          {cancelButtonContent}
        </Button>
        <Button
          ref={confirm}
          variant={confirmButtonType === 'normal' ? 'secondary' : confirmButtonType}
          onClick={() => onClose('confirm')}
        >
          {confirmButtonContent}
        </Button>
      </Dialog.Footer>
    </Dialog>
  )
}
