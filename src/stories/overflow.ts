// Ajuda dos testes de componentes que escondem o que não cabe: o que aparece na tela e o que passa da borda.

export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Os itens visíveis dentro de `box` e os nomes dos que passam da borda direita dele. */
export function overflowOf(box: HTMLElement, selector: string) {
  const edge = box.getBoundingClientRect().right
  const shown = [...box.querySelectorAll<HTMLElement>(selector)].filter(
    (item) => item.getClientRects().length > 0 && item.getBoundingClientRect().width > 0 && getComputedStyle(item).visibility !== 'hidden',
  )
  const past = shown
    .filter((item) => item.getBoundingClientRect().right > edge + 1)
    .map((item) => item.textContent || item.getAttribute('aria-label') || '?')
  return { shown: shown.length, past }
}

/** Um contêiner que se ajusta ao conteúdo, como uma célula de tabela ou um popover: onde nasce o loop de medida. */
export const fitContentBox = { width: 'fit-content', maxWidth: '16rem' } as const

/** Uma linha flex estreita, como um cabeçalho com título e ações. */
export const flexRowBox = { display: 'flex', width: '16rem' } as const

/** Uma largura fixa: os itens crescem sem o contêiner mudar, como quando a fonte termina de carregar. */
export const fixedBox = { width: '16rem' } as const
