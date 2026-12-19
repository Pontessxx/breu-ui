import type { ReactNode } from 'react'

// Etiqueta (<Button, </Button), texto entre aspas, nome de atributo (antes do "=") e fim da etiqueta (> ou />).
const jsx = /(<\/?[A-Za-z][\w.]*)|("[^"]*"|'[^']*')|(\b[A-Za-z][\w-]*)(?==)|(\/?>)/g
// Linhas de import, export e return: palavras-chave, textos entre aspas e etiquetas.
const code = /(\b(?:import|from|export|default|function|return)\b)|("[^"]*"|'[^']*')|(<\/?[A-Za-z][\w.]*)|(\b[A-Za-z][\w-]*)(?==)|(\/?>)/g

/** Colors a line with spans. It does not understand all of JavaScript: it is enough for the examples on the pages. */
export function highlightLine(line: string): ReactNode[] {
  const isCode = /^\s*(import|export|return)\b/.test(line)
  const out: ReactNode[] = []
  let last = 0
  for (const match of line.matchAll(isCode ? code : jsx)) {
    const index = match.index ?? 0
    if (index > last) out.push(line.slice(last, index))
    let kind: string
    if (isCode) kind = match[1] ? 'keyword' : match[2] ? 'string' : match[3] ? 'tag' : match[4] ? 'attr' : 'tag'
    else kind = match[1] ? 'tag' : match[2] ? 'string' : match[3] ? 'attr' : 'tag'
    out.push(
      <span key={index} className={`code-example__${kind}`}>
        {match[0]}
      </span>,
    )
    last = index + match[0].length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}
