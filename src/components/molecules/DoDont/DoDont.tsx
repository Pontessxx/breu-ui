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
  /** Exemplos largos: cada lado pede mais largura, e os dois se empilham quando não cabem lado a lado. */
  wide?: boolean
}

/** Um par certo e errado, lado a lado. */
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
