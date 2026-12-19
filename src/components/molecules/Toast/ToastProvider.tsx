import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ToastContext, ToastItemContext, type ToastApi } from './ToastContext.ts'
import './Toast.scss'

export type ToastPosition = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'

/** The duration of the exit animation: it is Breu's `--duration-fast`. */
const EXIT = 200

type Entry = { id: string; element: ReactElement; version: number; leaving: boolean }

type ToastProviderProps = {
  children: ReactNode
  /** The corner of the stack. */
  position?: ToastPosition
  /** How many are shown in the stack. The older ones wait behind, with their time paused. */
  limit?: number
  /** Keeps the stack always expanded. Without it, it expands on hover or focus. */
  expand?: boolean
  /** Shows the time line on every toast. */
  showProgressBar?: boolean
}

let count = 0

type SlotProps = {
  id: string
  children: ReactNode
  style: CSSProperties
  leaving: boolean
  behind: boolean
  waiting: boolean
  onHeight: (id: string, height: number) => void
}

/** A place in the stack. Measures the toast, so the expanded stack knows where to put the others. */
function Slot({ id, children, style, leaving, behind, waiting, onHeight }: SlotProps) {
  const ref = useRef<HTMLLIElement>(null)
  useLayoutEffect(() => {
    const toast = ref.current?.firstElementChild
    if (!(toast instanceof HTMLElement)) return
    // Atrás da pilha o toast tem a altura do da frente: a medida que vale é a de quando ele está solto.
    const measure = () => {
      if (!ref.current?.dataset.behind) onHeight(id, toast.offsetHeight)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(toast, { box: 'border-box' })
    return () => observer.disconnect()
  }, [id, onHeight])

  return (
    <li ref={ref} className="toaster__slot" style={style} data-toast={id} data-leaving={leaving || undefined} data-behind={behind || undefined} data-waiting={waiting || undefined}>
      {children}
    </li>
  )
}

/** Keeps the stack of toasts and draws it in the `body`. One per application, near the root. */
export function ToastProvider({ children, position = 'bottom-end', limit = 3, expand = false, showProgressBar = false }: ToastProviderProps) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const region = useRef<HTMLDivElement>(null)
  const polite = useRef<HTMLDivElement>(null)
  const assertive = useRef<HTMLDivElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const [heights, setHeights] = useState<Record<string, number>>({})
  const [setHeight] = useState(
    () => (id: string, height: number) => setHeights((all) => (all[id] === height ? all : { ...all, [id]: height })),
  )

  const api = useMemo<ToastApi>(() => {
    const remove = (match: (entry: Entry) => boolean) => {
      setEntries((list) => list.map((entry) => (match(entry) ? { ...entry, leaving: true } : entry)))
      window.setTimeout(() => setEntries((list) => list.filter((entry) => !(entry.leaving && match(entry)))), EXIT)
    }
    return {
      show: (element) => {
        const id = `toast-${++count}`
        setEntries((list) => [...list, { id, element, version: 0, leaving: false }])
        return id
      },
      update: (id, element) =>
        setEntries((list) => list.map((entry) => (entry.id === id ? { ...entry, element, version: entry.version + 1 } : entry))),
      dismiss: (id) => {
        // Se o foco está no que vai sair, ele passa para outro toast ou volta para onde estava.
        const slots = [...(region.current?.querySelectorAll<HTMLElement>('[data-toast]') ?? [])]
        const active = document.activeElement as HTMLElement | null
        const current = slots.find((slot) => slot.contains(active))
        if (current && (!id || current.dataset.toast === id)) {
          // O mais novo dos que sobram, que é o da frente.
          const other = id ? [...slots].reverse().find((slot) => slot !== current && !slot.dataset.leaving && !slot.dataset.waiting) : undefined
          const target = other?.querySelector<HTMLElement>('.toast__dismiss') ?? returnTo.current
          if (target?.isConnected) target.focus({ preventScroll: true })
          if (document.activeElement === active) active?.blur()
        }
        remove((entry) => !id || entry.id === id)
      },
    }
  }, [])

  const empty = entries.length === 0
  // Uma região que esvazia embaixo do ponteiro não avisa que ele saiu.
  if (empty && hovered) setHovered(false)
  if (empty && focused) setFocused(false)

  // Numa aba escondida o tempo não corre.
  useEffect(() => {
    const onChange = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  // Guarda o último foco fora das notificações, para devolvê-lo quando um toast fecha.
  useEffect(() => {
    const onFocusIn = (event: globalThis.FocusEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('[data-toast-region]')) returnTo.current = target
    }
    document.addEventListener('focusin', onFocusIn)
    return () => document.removeEventListener('focusin', onFocusIn)
  }, [])

  // F8 leva o foco às notificações.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'F8' || !region.current?.querySelector('[data-toast]')) return
      event.preventDefault()
      region.current.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  // As regiões vivas existem desde o começo; o texto novo entra nelas e sai depois de lido.
  const announce = (message: string, urgent: boolean) => {
    const line = document.createElement('p')
    line.textContent = message
    const target = urgent ? assertive.current : polite.current
    window.setTimeout(() => target?.append(line), 100)
    window.setTimeout(() => line.remove(), 7000)
  }

  // A posição de cada um, do mais novo (na frente) ao mais antigo. Um que está saindo não empurra os outros.
  const expanded = expand || hovered || focused
  let depth = 0
  let above = 0
  let front = 0
  const slots: { entry: Entry; depth: number; above: number; waiting: boolean }[] = []
  for (let index = entries.length - 1; index >= 0; index--) {
    const entry = entries[index]
    slots.unshift({ entry, depth, above, waiting: depth >= limit })
    if (entry.leaving) continue
    const height = heights[entry.id] ?? 0
    if (depth === 0) front = height
    if (depth < limit) above += height
    depth++
  }
  const shown = Math.min(depth, limit)
  const stack = { '--front': `${front}px`, '--total': `${above}px`, '--shown': shown } as CSSProperties

  return (
    <ToastContext.Provider value={api}>
      {children}
      {createPortal(
        // `data-toast-region` mantém a pilha usável com um diálogo aberto (veja useOverlayBehavior).
        <div className={`toaster toaster--${position}`} data-toast-region="" data-overlay-layer="">
          <div
            ref={region}
            role="region"
            aria-label="Notifications"
            tabIndex={-1}
            className="toaster__region"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocused(false)}
          >
            <ol className="toaster__list" style={stack} data-expanded={expanded || undefined} data-empty={shown === 0 || undefined}>
              {slots.map(({ entry, depth, above, waiting }) => (
                <Slot
                  key={entry.id}
                  id={entry.id}
                  style={{ '--depth': depth, '--above': `${above}px` } as CSSProperties}
                  leaving={entry.leaving}
                  behind={!expanded && depth > 0}
                  waiting={waiting}
                  onHeight={setHeight}
                >
                  <ToastItemContext.Provider
                    value={{
                      paused: hovered || focused || hidden || waiting,
                      showProgressBar,
                      version: entry.version,
                      dismiss: () => api.dismiss(entry.id),
                      announce,
                    }}
                  >
                    {entry.element}
                  </ToastItemContext.Provider>
                </Slot>
              ))}
            </ol>
          </div>
          <div ref={polite} className="toaster__announcer" aria-live="polite" />
          <div ref={assertive} className="toaster__announcer" aria-live="assertive" />
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}
