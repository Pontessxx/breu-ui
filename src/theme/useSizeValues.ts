import { useMemo } from 'react'
import tokensCss from '../styles/tokens/tokens.css?raw'

export type SizeValue = {
  /** Valor final, já resolvido. Ex.: 0.5rem */
  output: string
  /** Como está declarado. Quando aponta para outro token, vira {categoria.passo}. Ex.: {space.xs} */
  source: string
}

/** `--space-xs` vira `{space.xs}`, `--font-size-md` vira `{font-size.md}`. */
function toReference(name: string) {
  const [, category, step] = name.match(/^(font-size|line-height|line-width|[a-z]+)-(.+)$/) ?? []
  return category ? `{${category}.${step}}` : `{${name}}`
}

function declaredSource(name: string) {
  const raw = tokensCss.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1].trim() ?? ''
  return raw.replace(/var\(--([a-z0-9-]+)\)/g, (_, token: string) => toReference(token))
}

export function useSizeValues(names: string[]): Record<string, SizeValue> {
  const key = names.join()

  return useMemo(() => {
    const styles = getComputedStyle(document.documentElement)
    return Object.fromEntries(
      key.split(',').map((name) => [name, { output: styles.getPropertyValue(name).trim(), source: declaredSource(name) }]),
    )
  }, [key])
}
