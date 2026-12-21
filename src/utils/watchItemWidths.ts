/**
 * Avisa quando um item dentro de `root` muda de largura sem a caixa mudar: um texto ou um contador que muda, a fonte
 * que termina de carregar. Para componentes que escondem o que não cabe.
 *
 * Só conta a mudança de um item já medido. O primeiro tamanho de um item novo apenas é guardado: esses componentes
 * criam e tiram itens a cada medida, e reagir a isso mediria de novo sem fim. Itens novos passam a ser observados
 * sozinhos. Devolve a função que para de observar.
 */
export function watchItemWidths(root: Element, selector: string, onChange: () => void) {
  const widths = new WeakMap<Element, number>()
  const resize = new ResizeObserver((entries) => {
    let changed = false
    for (const entry of entries) {
      const width = entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width
      const before = widths.get(entry.target)
      widths.set(entry.target, width)
      // Um item escondido mede 0: sumir ou voltar não é mudar de largura.
      if (before !== undefined && before > 0 && width > 0 && Math.abs(before - width) > 0.5) changed = true
    }
    if (changed) onChange()
  })
  // A caixa inteira, com espaçamento e borda: o padrão do ResizeObserver mede só o conteúdo e perderia essas mudanças.
  const track = () => root.querySelectorAll(selector).forEach((item) => resize.observe(item, { box: 'border-box' }))
  track()
  const mutations = new MutationObserver(track)
  mutations.observe(root, { childList: true, subtree: true })
  return () => {
    resize.disconnect()
    mutations.disconnect()
  }
}
