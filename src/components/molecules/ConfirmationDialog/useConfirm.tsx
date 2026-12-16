import { createRoot } from 'react-dom/client'
import type { ReactNode } from 'react'
import { ConfirmationDialog, type ConfirmationDialogProps } from './ConfirmationDialog.tsx'

export type ConfirmOptions = Pick<
  ConfirmationDialogProps,
  'title' | 'confirmButtonContent' | 'cancelButtonContent' | 'confirmButtonType' | 'overrideButtonFocus' | 'width' | 'height'
> & {
  /** O corpo do diálogo. */
  content: ReactNode
}

/**
 * Pergunta e espera: `await confirm({ title, content })` devolve `true` se a pessoa confirmou, e `false` se cancelou,
 * fechou ou apertou Esc. Dispensa guardar o estado de aberto, e serve para fluxos que são escritos em linha.
 * O foco volta a quem o tinha antes da pergunta.
 */
export function useConfirm() {
  return (options: ConfirmOptions) =>
    new Promise<boolean>((resolve) => {
      const host = document.createElement('div')
      document.body.append(host)
      const root = createRoot(host)
      const finish = (answer: boolean) => {
        root.unmount()
        host.remove()
        resolve(answer)
      }
      const { content, ...props } = options
      root.render(
        <ConfirmationDialog {...props} onClose={(gesture) => finish(gesture === 'confirm')}>
          {content}
        </ConfirmationDialog>,
      )
    })
}
