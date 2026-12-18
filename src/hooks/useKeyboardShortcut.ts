import { useEffect, useEffectEvent } from 'react'

export type KeyboardShortcutOptions = {
  /** Liga e desliga. O padrão é ligado. */
  enabled?: boolean
  /** Um atalho sem Ctrl, Cmd ou Alt, como `g` ou `/`, é ignorado enquanto se digita num campo. Passe `true` para valer também lá. */
  allowInInput?: boolean
  /** Chama `event.preventDefault()` quando o atalho vale. O padrão é `true`. */
  preventDefault?: boolean
}

const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

/** Lê "mod+k", "shift+/", "alt+arrowup". `mod` é o Cmd no Mac e o Ctrl nos outros. */
function parse(shortcut: string) {
  const parts = shortcut.toLowerCase().split('+').map((part) => part.trim())
  const key = parts.pop() ?? ''
  return {
    key,
    mod: parts.includes('mod'),
    ctrl: parts.includes('ctrl'),
    alt: parts.includes('alt'),
    shift: parts.includes('shift'),
  }
}

/**
 * Chama `onShortcut` quando o atalho é apertado. O atalho é escrito assim: `mod+k`, `shift+/`, `g`. Um atalho sem
 * Ctrl, Cmd ou Alt só vale fora dos campos de texto. Ignora a repetição de uma tecla segurada e a digitação com IME.
 */
export function useKeyboardShortcut(
  shortcut: string,
  onShortcut: (event: KeyboardEvent) => void,
  { enabled = true, allowInInput = false, preventDefault = true }: KeyboardShortcutOptions = {},
) {
  const handle = useEffectEvent(onShortcut)

  useEffect(() => {
    if (!enabled) return
    const wanted = parse(shortcut)
    const mac = isMac()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.isComposing || event.defaultPrevented) return
      if (event.key.toLowerCase() !== wanted.key) return
      if (event.ctrlKey !== (wanted.ctrl || (wanted.mod && !mac))) return
      if (event.metaKey !== (wanted.mod && mac)) return
      if (event.altKey !== wanted.alt) return
      // Em teclas que já saem com o Shift, como "?", ele não conta.
      if (/^[a-z0-9]$/.test(wanted.key) && event.shiftKey !== wanted.shift) return
      const withModifier = wanted.mod || wanted.ctrl || wanted.alt
      if (!withModifier && !allowInInput && isTyping(event.target)) return
      if (preventDefault) event.preventDefault()
      handle(event)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [shortcut, enabled, allowInInput, preventDefault])
}
