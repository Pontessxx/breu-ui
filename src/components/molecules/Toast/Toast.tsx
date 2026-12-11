import { Check, Undo2 } from 'lucide-react'
import './Toast.scss'

type ToastProps = {
  children: string
  /** Mostra o botão de desfazer. Use quando a ação pode ser revertida. */
  undo?: boolean
  onUndo?: () => void
}

/** Confirmação curta de algo que já aconteceu. Fundo de ação principal, com visto verde. */
export function Toast({ children, undo = false, onUndo }: ToastProps) {
  return (
    <div className="toast" role="status">
      <span className="toast__ok" aria-hidden="true">
        <Check className="toast__ok-icon" />
      </span>
      <span className="toast__text">{children}</span>
      {undo && (
        <button type="button" className="toast__undo" onClick={onUndo}>
          <Undo2 className="toast__undo-icon" aria-hidden="true" />
          Undo
        </button>
      )}
    </div>
  )
}
