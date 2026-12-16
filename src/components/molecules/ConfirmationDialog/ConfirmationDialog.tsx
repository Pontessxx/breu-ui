import { useRef, type ReactNode } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Dialog, type DialogProps } from '../Dialog/Dialog.tsx'

export type ConfirmationGesture = 'confirm' | 'cancel' | 'close-button' | 'escape' | 'backdrop'

export type ConfirmationDialogProps = {
  /** Uma pergunta curta e específica, em até umas cinco palavras: "Delete repository?", não "Are you sure?". */
  title: ReactNode
  /** O corpo: o que acontece, e o que é afetado. Dê contexto para decidir. */
  children: ReactNode
  /** Chamado quando o diálogo pede para fechar. O argumento diz como: só `confirm` é um sim. */
  onClose: (gesture: ConfirmationGesture) => void
  /** O texto do botão de confirmar. Diz o que acontece, com um verbo: "Delete repository", não "Yes". O padrão é "OK". */
  confirmButtonContent?: ReactNode
  /** O texto do botão de cancelar. O padrão é "Cancel". */
  cancelButtonContent?: ReactNode
  /** O estilo do botão de confirmar. `danger` para o que apaga ou não se desfaz. O padrão é `primary`. */
  confirmButtonType?: 'primary' | 'danger' | 'normal'
  /** Quem recebe o foco ao abrir. O padrão é o botão de confirmar, ou o de cancelar quando o tipo é `danger`. Raramente mude. */
  overrideButtonFocus?: 'confirm' | 'cancel'
  width?: DialogProps['width']
  height?: DialogProps['height']
  className?: string
}

/**
 * Pede a confirmação de uma ação importante ou que não se desfaz. É um `Dialog` com o papel `alertdialog`, um título,
 * um texto e dois botões. Num `danger`, o foco abre no botão de cancelar: apertar Enter sem pensar não apaga nada.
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
