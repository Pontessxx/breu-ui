import type { ReactNode } from 'react'
import './Code.scss'

type CodeProps = {
  /** The code, on one line. */
  children: ReactNode
  /** Text size. `sm` is for dense places, such as a table. */
  size?: 'sm' | 'md'
}

export function Code({ children, size = 'sm' }: CodeProps) {
  return <code className={`code code--${size}`}>{children}</code>
}
