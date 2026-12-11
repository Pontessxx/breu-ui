import type { ReactNode } from 'react'
import { DocsExample } from '../DocsExample/DocsExample.tsx'
import { ShowcaseItem } from '../ShowcaseItem/ShowcaseItem.tsx'

type DoDontProps = {
  /** O que fazer, numa frase. */
  do: string
  /** O que evitar, numa frase. */
  dont: string
  /** Exemplo vivo acima da frase do Do. */
  doSample?: ReactNode
  /** Exemplo vivo acima da frase do Don't. */
  dontSample?: ReactNode
}

/** Um par certo e errado, lado a lado. */
export function DoDont({ do: doText, dont, doSample, dontSample }: DoDontProps) {
  return (
    <DocsExample layout="row">
      <ShowcaseItem title="Do" tone="do" caption={doText}>
        {doSample}
      </ShowcaseItem>
      <ShowcaseItem title="Don’t" tone="dont" caption={dont}>
        {dontSample}
      </ShowcaseItem>
    </DocsExample>
  )
}
