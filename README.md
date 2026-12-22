# breu-ui

Componentes em React do design system Breu, organizados em Atomic Design.

## Rodar

```bash
npm install
npm run dev        # app
npm run storybook  # Storybook em http://localhost:6006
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
├── foundations/     stories dos tokens
└── styles/          estilos globais em Sass (_breu.scss: atalhos dos tokens)
    └── tokens/      os tokens do Breu (tokens.css e _tokens.scss)
```
# breu-ui
