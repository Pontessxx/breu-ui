import type { ReactNode } from 'react'
import './Code.scss'

type CodeProps = {
  children: ReactNode
  size?: 'sm' | 'md'
}

export function Code({ children, size = 'sm' }: CodeProps) {
  return <code className={`code code--${size}`}>{children}</code>
}
