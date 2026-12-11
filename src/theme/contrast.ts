/** Lê "#rrggbb", "#rgb" ou "rgb(r, g, b)". Devolve null se não entender. */
function parseColor(value: string): [number, number, number] | null {
  const text = value.trim()
  const hex = text.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map((ch) => ch + ch).join('') : hex[1]
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number]
  }
  const rgb = text.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i)
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null
}

const luminance = ([r, g, b]: [number, number, number]) => {
  const [lr, lg, lb] = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

/** Razão de contraste do WCAG entre duas cores, ou null se alguma não puder ser lida. */
export function contrastRatio(a: string, b: string): number | null {
  const ca = parseColor(a)
  const cb = parseColor(b)
  if (!ca || !cb) return null
  const [light, dark] = [luminance(ca), luminance(cb)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}
