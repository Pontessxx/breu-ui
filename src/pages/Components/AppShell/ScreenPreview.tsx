import { useEffect, useRef, useState } from 'react'

/** O exemplo numa janela própria, com a largura pedida, reduzido para caber. Assim as quebras de tela valem de verdade. */
export function ScreenPreview({ width, height, title }: { width: number; height: number; title: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const frame = useRef<HTMLIFrameElement>(null)

  // A janela de dentro acompanha o tema da página.
  const syncTheme = () => {
    const inner = frame.current?.contentDocument?.documentElement
    if (inner) inner.dataset.theme = document.documentElement.dataset.theme
  }
  useEffect(() => {
    const observer = new MutationObserver(syncTheme)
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
        src={`${import.meta.env.BASE_URL}examples/appshell`}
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
