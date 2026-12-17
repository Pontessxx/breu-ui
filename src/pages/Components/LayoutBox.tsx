import type { ReactNode } from 'react'

/** Um bloco de mentira para os exemplos de layout: só mostra onde o conteúdo vai. */
export function LayoutBox({ children, tall = false }: { children?: ReactNode; tall?: boolean }) {
  return (
    <div
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        minWidth: '3rem',
        minHeight: tall ? '4rem' : '2.5rem',
        border: 'var(--line-width) solid var(--color-border-control)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-bg-raised)',
        color: 'var(--color-text-muted)',
        fontSize: 'var(--font-size-sm)',
      }}
    >
      {children}
    </div>
  )
}
