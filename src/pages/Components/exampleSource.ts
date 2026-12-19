/**
 * O código mostrado na documentação sai do próprio arquivo do exemplo (importado com `?raw`), para os dois nunca
 * ficarem diferentes. Os arquivos seguem a forma: imports, dados, `export function`, e um `return (` no fim.
 */

/** O arquivo inteiro, com os imports como quem usa o Breu os escreve. É o que o Storybook mostra. */
export function fullSource(raw: string) {
  return raw.replaceAll('\r\n', '\n').replaceAll("'../../../components/", "'./components/").trim()
}

const dedent = (text: string, spaces: number) => text.replaceAll(new RegExp(`^ {${spaces}}`, 'gm'), '').trim()

/** O mesmo arquivo em partes, para o `CodeExample` do site: os dados e o estado vão no `setup`, e o JSX no `code`. */
export function exampleParts(raw: string) {
  const lines = fullSource(raw).split('\n')
  const imports = lines.filter((line) => line.startsWith('import '))
  const [data, component] = lines.slice(imports.length).join('\n').split('\nexport function ')
  const [head, jsx] = component.split('\n  return (\n')
  const [signature, ...state] = head.split('\n')
  return {
    imports,
    name: signature.slice(0, signature.indexOf('(')),
    setup: [data.trim(), dedent(state.join('\n'), 2)].filter(Boolean).join('\n\n'),
    code: dedent(jsx.slice(0, jsx.lastIndexOf('\n  )')), 4),
  }
}
