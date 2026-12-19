import type { CSSProperties } from 'react'
import './TextSample.scss'

export type TextStyleName = 'display' | 'h1' | 'h2' | 'h3' | 'body-lg' | 'body' | 'body-sm' | 'label'

type TextSampleProps = {
  /** Name of the style: reads the --text-{style}-* tokens. */
  textStyle: TextStyleName
  /** The sample sentence. */
  children?: string
}

/** A sentence written in one of the text styles, with tokens only. */
export function TextSample({ textStyle, children = 'From the dark, only the essential shows' }: TextSampleProps) {
  const token = (property: string) => `var(--text-${textStyle}-${property})`
  const style: CSSProperties = {
    fontSize: token('size'),
    fontWeight: token('weight') as unknown as number,
    lineHeight: token('line-height'),
    letterSpacing: token('letter-spacing'),
    textTransform: textStyle === 'label' ? 'uppercase' : undefined,
  }

  return (
    <p className="text-sample" style={style}>
      {children}
    </p>
  )
}
