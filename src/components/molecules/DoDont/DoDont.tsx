import type { ReactNode } from 'react'
import { DocsExample } from '../DocsExample/DocsExample.tsx'
import { ShowcaseItem } from '../ShowcaseItem/ShowcaseItem.tsx'

type DoDontProps = {
  /** What to do, in one sentence. */
  do: string
  /** What to avoid, in one sentence. */
  dont: string
  /** Live example above the Do sentence. */
  doSample?: ReactNode
  /** Live example above the Don't sentence. */
  dontSample?: ReactNode
  /** Wide examples: each side asks for more width, and the two stack when they do not fit side by side. */
  wide?: boolean
}

/** A right and wrong pair, side by side. */
export function DoDont({ do: doText, dont, doSample, dontSample, wide }: DoDontProps) {
  return (
    <DocsExample layout="row">
      <ShowcaseItem title="Do" tone="do" caption={doText} wide={wide}>
        {doSample}
      </ShowcaseItem>
      <ShowcaseItem title="Don’t" tone="dont" caption={dont} wide={wide}>
        {dontSample}
      </ShowcaseItem>
    </DocsExample>
  )
}
