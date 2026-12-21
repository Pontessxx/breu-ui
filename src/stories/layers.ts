// Ajuda dos testes de listas e camadas: o que fica à vista e pode ser clicado, e onde a lista pode ser cortada.

/** O elemento é o que aparece no ponto central dele: nenhum contêiner o corta e nada o cobre. */
export function isReachable(element: HTMLElement) {
  const box = element.getBoundingClientRect()
  if (box.width === 0 || box.height === 0) return false
  const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
  return hit !== null && element.contains(hit)
}

/** Um contêiner baixo que rola, como uma tabela ou o corpo de um diálogo: corta o que passa da borda dele. */
export const scrollBox = { height: '4rem', overflow: 'auto' } as const
