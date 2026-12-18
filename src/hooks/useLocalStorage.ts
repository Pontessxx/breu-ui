import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'

// Quem está ouvindo, para as outras partes desta aba saberem de uma mudança (o evento `storage` só chega às outras abas).
const listeners = new Set<() => void>()
// Onde o valor fica quando o navegador nega o armazenamento (modo privado, cota cheia): vale até a página fechar.
const memory = new Map<string, string>()

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return memory.get(key) ?? null
  }
}

function write(key: string, raw: string | null) {
  try {
    if (raw === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, raw)
  } catch {
    if (raw === null) memory.delete(key)
    else memory.set(key, raw)
  }
  listeners.forEach((listener) => listener())
}

/**
 * Um estado que sobrevive ao recarregar a página, guardado em `localStorage` como JSON. Fica igual em todos os lugares
 * que usam a mesma chave, inclusive em outras abas. Se o valor guardado não for JSON válido, vale o inicial.
 * Se o navegador negar o armazenamento, o estado continua funcionando, só não persiste.
 * Devolve `[valor, definir, remover]`. `definir` aceita um valor ou uma função, como o `setState`.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [initial] = useState(initialValue)

  const subscribe = useCallback(
    (onChange: () => void) => {
      listeners.add(onChange)
      const onStorage = (event: StorageEvent) => {
        if (event.key === key || event.key === null) onChange()
      }
      window.addEventListener('storage', onStorage)
      return () => {
        listeners.delete(onChange)
        window.removeEventListener('storage', onStorage)
      }
    },
    [key],
  )
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  )

  const value = useMemo(() => (raw === null ? initial : safeParse<T>(raw, initial)), [raw, initial])

  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      const text = read(key)
      const current = text === null ? initial : safeParse<T>(text, initial)
      const resolved = typeof next === 'function' ? (next as (current: T) => T)(current) : next
      write(key, JSON.stringify(resolved))
    },
    [key, initial],
  )
  const remove = useCallback(() => write(key, null), [key])

  return [value, setValue, remove] as const
}

function safeParse<T>(text: string, fallback: T): T {
  try {
    return JSON.parse(text) as T
  } catch {
    return fallback
  }
}
