import { createRoot } from 'react-dom/client'
import type { ReactNode } from 'react'
import { ConfirmationDialog, type ConfirmationDialogProps } from './ConfirmationDialog.tsx'

export type ConfirmOptions = Pick<
  ConfirmationDialogProps,
  'title' | 'confirmButtonContent' | 'cancelButtonContent' | 'confirmButtonType' | 'overrideButtonFocus' | 'width' | 'height'
> & {
  /** The body of the dialog. */
  content: ReactNode
}

/**
 * Asks and waits: `await confirm({ title, content })` returns `true` if the person confirmed, and `false` if they canceled,
 * closed it or pressed Esc. There is no open state to keep, and it suits flows that are written inline.
 * Focus returns to whatever had it before the question.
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
