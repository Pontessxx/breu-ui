import { useEffect, useRef, useState } from 'react'

type ScreenPreviewProps = {
  width: number
  height: number
  title: string
  /** No Storybook, qual story do AppShell a janela abre. */
  story?: string
}

const currentTheme = () => document.documentElement.dataset.theme ?? 'dark'

/** No site, a janela abre a rota do exemplo. O Storybook não tem essa rota: lá ela abre o story, no tema da página. */
const address = (story: string, theme: string) =>
  '__STORYBOOK_PREVIEW__' in window
    ? `iframe.html?id=templates-appshell--${story}&viewMode=story&globals=theme:${theme}`
    : `${import.meta.env.BASE_URL}examples/appshell`

/** O exemplo numa janela própria, com a largura pedida, reduzido para caber. Assim as quebras de tela valem de verdade. */
export function ScreenPreview({ width, height, title, story = 'default' }: ScreenPreviewProps) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const frame = useRef<HTMLIFrameElement>(null)
  const [theme, setTheme] = useState(currentTheme)

  // A janela de dentro acompanha o tema da página.
  const syncTheme = () => {
    const inner = frame.current?.contentDocument?.documentElement
    if (inner) inner.dataset.theme = document.documentElement.dataset.theme
  }
  useEffect(() => {
    const observer = new MutationObserver(() => {
      syncTheme()
      setTheme(currentTheme())
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = box.current
    if (!node) return
    const observer = new ResizeObserver(() => setScale(Math.min(1, node.clientWidth / width)))
    observer.observe(node)
    return () => observer.disconnect()
  }, [width])

  return (
    <div ref={box} style={{ width: '100%', height: height * scale, overflow: 'hidden' }}>
      <iframe
        ref={frame}
        onLoad={syncTheme}
        title={title}
        src={address(story, theme)}
        loading="lazy"
        style={{
          display: 'block',
          width,
          height,
          marginInline: width * scale < 600 ? 'auto' : undefined,
          border: 'var(--line-width) solid var(--color-border)',
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'top left',
        }}
      />
    </div>
  )
}
