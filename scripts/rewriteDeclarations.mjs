// Ajusta um arquivo .d.ts gerado pelo tsc para quem instala o pacote.
// Função pura (sem imports do Node), para o teste em src/library poder importá-la no navegador.

/**
 * Troca `.ts` e `.tsx` por `.js` nos endereços de import (`from '...'` e `import('...')`) e remove os imports
 * de estilo (`import './X.scss'`): no pacote não há arquivos .tsx nem .scss, os estilos vão em styles.css.
 * @param {string} source Conteúdo de um .d.ts
 * @returns {string} O mesmo conteúdo, pronto para o pacote
 */
export function rewriteDeclaration(source) {
  return source
    .replace(/^import\s+(['"])[^'"\n]+\.(?:scss|css)\1;?[ \t]*\r?\n?/gm, '')
    .replace(/(\bfrom\s*|\bimport\(\s*)(['"])([^'"\n]+)\.tsx?\2/g, '$1$2$3.js$2')
}
