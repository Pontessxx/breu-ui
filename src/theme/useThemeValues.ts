import { useMemo } from 'react'

export type ThemeValues = Record<'light' | 'dark', Record<string, string>>

const channel = (value: number) => Math.round(Math.min(1, Math.max(0, value)) * 255).toString(16).padStart(2, '0')

/** Converte o que o navegador devolve para uma cor ("rgb(r, g, b)" ou "color(srgb r g b)") em "#RRGGBB". */
function toHex(css: string): string | null {
  const rgb = css.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i)
  if (rgb) return `#${[rgb[1], rgb[2], rgb[3]].map((v) => channel(Number(v) / 255)).join('')}`.toUpperCase()
  const srgb = css.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i)
  if (srgb) return `#${[srgb[1], srgb[2], srgb[3]].map((v) => channel(Number(v))).join('')}`.toUpperCase()
  return null
}

/**
 * Valor final de cada token nos dois temas, independente do tema ativo.
 * Usa um elemento temporário com data-theme, então vale o que está no CSS.
 * Um token que é uma conta de cor (`color-mix`) aparece já calculado, em hex.
 */
export function useThemeValues(names: string[]): ThemeValues {
  const key = names.join()

  return useMemo(() => {
    const read = (theme: 'light' | 'dark') => {
      const element = document.createElement('div')
      element.dataset.theme = theme
      element.style.display = 'none'
      document.body.append(element)
      const styles = getComputedStyle(element)
      const values = Object.fromEntries(
        key.split(',').map((name) => {
          const raw = styles.getPropertyValue(name).trim()
          if (!raw.includes('color-mix(')) return [name, raw]
          element.style.color = `var(${name})`
          return [name, toHex(getComputedStyle(element).color) ?? raw]
        }),
      )
      element.remove()
      return values
    }
    return { light: read('light'), dark: read('dark') }
  }, [key])
}
