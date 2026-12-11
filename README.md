# breu-ui

Componentes em React do design system Breu, organizados em Atomic Design.

## Rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── components/
│   ├── atoms/       menor peça: botão, campo, etiqueta
│   ├── molecules/   poucos átomos juntos: campo com rótulo e erro
│   ├── organisms/   blocos completos: header, tabela, formulário
│   └── templates/   layout da página, sem dados reais
├── pages/           templates com conteúdo, uma pasta por página
├── routes/          router.tsx: caminhos das páginas
└── styles/          estilos globais em Sass
```
# breu-ui
