import { useState } from 'react'

/**
 * O valor que `value` tinha antes da última mudança. Fica o mesmo enquanto `value` não muda, mesmo que o componente
 * renderize de novo (por isso difere do `usePrevious` clássico, que devolve o da renderização anterior). Na primeira
 * renderização devolve `undefined`.
 */
export function usePrevious<T>(value: T): T | undefined {
  const [state, setState] = useState<{ current: T; previous: T | undefined }>({ current: value, previous: undefined })
  if (!Object.is(state.current, value)) setState({ current: value, previous: state.current })
  return state.previous
}
