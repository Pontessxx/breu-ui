import { Check, Info, TriangleAlert, X } from 'lucide-react'
import {
  Children,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Button, type ButtonProps, type Visual } from '../../atoms/Button/Button.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
import { ProgressBar } from '../../atoms/ProgressBar/ProgressBar.tsx'
import { Spinner } from '../../atoms/Spinner/Spinner.tsx'
import { ToastItemContext } from './ToastContext.ts'
import './Toast.scss'

// Sem círculo nos ícones: o círculo é o do próprio toast.
const icons = { info: Info, success: Check, warning: TriangleAlert, critical: X }

export type ToastVariant = keyof typeof icons | 'loading'

/** How far to drag sideways, in screen pixels, for the toast to go away. */
const SWIPE_DISTANCE = 80

type ToastProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** `Toast.Title` (required), `Toast.Description` and `Toast.Action`. */
  children: ReactNode
  /** The kind of message. It sets the icon, the color and how it is announced. */
  variant?: ToastVariant
  /**
   * Milliseconds until it closes by itself: 5000, or 8000 with an action. `0` stays until someone closes it. Toasts that are `critical`,
   * `loading` or have `progress` never close by themselves.
   */
  duration?: number
  /** Shows the line of time remaining. It does not change the time, and it is not the `progress` bar. */
  showProgressBar?: boolean
  /** The progress of a task, from 0 to 100. Shows a `ProgressBar`. */
  progress?: number
  /** Another icon in place of the variant's. Decorative. */
  leadingVisual?: Visual
}

/**
 * A short confirmation that floats in the corner of the screen. Show it with `useToast().show(<Toast>…</Toast>)`. For what
 * the person has to read or solve, use `Banner` or `InlineMessage`.
 */
export function Toast({
  children,
  variant = 'info',
  duration,
  showProgressBar,
  progress,
  leadingVisual,
  className = '',
  onKeyDown,
  ...props
}: ToastProps) {
  const item = useContext(ToastItemContext)
  const titleId = useId()
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<number | null>(null)
  const spoken = useRef('')

  // A ação fica fora do texto, à direita, e toma o lugar do botão de fechar.
  const parts = Children.toArray(children)
  // Pela marca, e não pela função: a atualização a quente do Vite troca a função e deixaria a ação no meio do texto.
  const isAction = (child: ReactNode) => isValidElement(child) && typeof child.type === 'function' && 'toastAction' in child.type
  const action = parts.filter(isAction)
  const hasAction = action.length > 0
  const stays = variant === 'critical' || variant === 'loading' || progress !== undefined
  const length = duration ?? (hasAction ? 8000 : 5000)
  const time = item && !stays && length > 0 && Number.isFinite(length) ? length : 0
  const paused = item?.paused ?? false
  const version = item?.version ?? 0

  // O tempo para de correr enquanto a pessoa lê, e continua de onde estava.
  const remaining = useRef(time)
  useEffect(() => {
    remaining.current = time
  }, [time, version])
  const expire = useRef(item?.dismiss)
  useEffect(() => {
    expire.current = item?.dismiss
  })
  useEffect(() => {
    if (!time || paused) return
    const start = performance.now()
    const timer = window.setTimeout(() => expire.current?.(), remaining.current)
    return () => {
      window.clearTimeout(timer)
      remaining.current -= performance.now() - start
    }
  }, [time, paused, version])

  // Anuncia só quando o texto muda: o andamento de um envio não é lido a cada passo.
  useEffect(() => {
    if (!item || !ref.current) return
    const text = [...ref.current.querySelectorAll('.toast__title, .toast__description')]
      .map((element) => element.textContent)
      .join('. ')
    if (text === spoken.current) return
    spoken.current = text
    item.announce(hasAction ? `${text}. Press F8 to reach the notification.` : text, variant === 'critical')
  })

  const Icon = leadingVisual ?? (variant === 'loading' ? null : icons[variant])

  const move = (x: number) => ref.current?.style.setProperty('--toast-drag', `${x}px`)
  const startDrag = (event: PointerEvent) => {
    if (!item || event.button !== 0 || (event.target as Element).closest('button, a')) return
    drag.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
    ref.current?.classList.add('toast--dragging')
  }
  const whileDrag = (event: PointerEvent) => {
    if (drag.current !== null) move(event.clientX - drag.current)
  }
  const endDrag = (event: PointerEvent) => {
    if (drag.current === null) return
    const distance = event.clientX - drag.current
    drag.current = null
    ref.current?.classList.remove('toast--dragging')
    if (event.type === 'pointerup' && Math.abs(distance) > SWIPE_DISTANCE) {
      // Sai para o lado em que foi empurrado.
      move(Math.sign(distance) * window.innerWidth)
      item?.dismiss()
    } else move(0)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.key !== 'Escape' || !item || event.defaultPrevented) return
    // Marca o evento: um diálogo aberto atrás não fecha junto.
    event.preventDefault()
    item.dismiss()
  }

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={titleId}
      {...props}
      className={`toast toast--${variant} ${className}`.trim()}
      onKeyDown={handleKeyDown}
      onPointerDown={startDrag}
      onPointerMove={whileDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <span className="toast__visual" aria-hidden="true">
        {Icon ? (
          <span className="toast__mark">
            <Icon />
          </span>
        ) : (
          <Spinner size="sm" srText={null} />
        )}
      </span>
      <div className="toast__body" id={titleId}>
        {parts.filter((child) => !isAction(child))}
      </div>
      {action}
      {item && (!hasAction || stays) && <IconButton className="toast__dismiss" icon={X} variant="ghost" size="sm" aria-label="Dismiss notification" onClick={item.dismiss} />}
      {progress !== undefined && <ProgressBar className="toast__progress" barSize="sm" progress={progress} aria-labelledby={titleId} />}
      {time > 0 && (showProgressBar ?? item?.showProgressBar) && (
        // A barra do tempo que falta. É só desenho: quem conta é o relógio acima.
        <span
          key={version}
          className="toast__timer"
          aria-hidden="true"
          style={{ animationDuration: `${time}ms`, animationPlayState: paused ? 'paused' : 'running' }}
        />
      )}
    </div>
  )
}

function Title({ children }: { children: ReactNode }) {
  return <span className="toast__title">{children}</span>
}

function Description({ children }: { children: ReactNode }) {
  return <span className="toast__description">{children}</span>
}

/** An action on what just happened, such as Undo. It closes the toast; `event.preventDefault()` keeps it. */
function Action({ className = '', onClick, ...props }: Omit<ButtonProps, 'variant' | 'size'>) {
  const item = useContext(ToastItemContext)
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) item?.dismiss()
  }
  return <Button {...props} variant="ghost" size="sm" className={`toast__action ${className}`.trim()} onClick={handleClick} />
}

Action.toastAction = true

Toast.Title = Title
Toast.Description = Description
Toast.Action = Action
