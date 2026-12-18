import { useState } from 'react'

/**
 * A seleção de uma lista, como as linhas de uma tabela. `ids` é a lista inteira, na ordem em que aparece. Um id que sai
 * da lista sai da seleção. Com `range`, `toggle` marca (ou desmarca) tudo entre o último item tocado e este, como o
 * Shift + clique. As funções não têm identidade estável.
 */
export function useSelection<T extends string | number>(ids: readonly T[]) {
  const [chosen, setChosen] = useState<ReadonlySet<T>>(new Set())
  const [anchor, setAnchor] = useState<T | undefined>(undefined)

  const selectedIds = ids.filter((id) => chosen.has(id))
  const count = selectedIds.length
  const allSelected = ids.length > 0 && count === ids.length
  const someSelected = count > 0 && !allSelected

  const toggle = (id: T, range = false) => {
    const turnOn = !chosen.has(id)
    const from = anchor === undefined ? -1 : ids.indexOf(anchor)
    const to = ids.indexOf(id)
    const targets = range && from !== -1 && to !== -1 ? ids.slice(Math.min(from, to), Math.max(from, to) + 1) : [id]
    const next = new Set(chosen)
    for (const target of targets) {
      if (turnOn) next.add(target)
      else next.delete(target)
    }
    setChosen(next)
    setAnchor(id)
  }

  return {
    selectedIds,
    count,
    allSelected,
    /** Parte da lista marcada, nem nada nem tudo: é o estado "misto" do checkbox de cima. */
    someSelected,
    isSelected: (id: T) => chosen.has(id),
    toggle,
    selectAll: () => setChosen(new Set(ids)),
    clear: () => {
      setChosen(new Set())
      setAnchor(undefined)
    },
    /** Marca tudo, ou limpa se já estava tudo marcado. */
    toggleAll: () => setChosen(allSelected ? new Set() : new Set(ids)),
  }
}
