# @pontessx/breu

Breu is a design system for React: design tokens, light and dark themes, accessible components and hooks.

## Links

- Documentation: <https://breu-nine.vercel.app>
- Storybook: <https://breu-nine.vercel.app/storybook/>
- Package on npm: <https://www.npmjs.com/package/@pontessx/breu>
- Source code: <https://github.com/Pontessxx/breu-ui>

## Install

```bash
npm install @pontessx/breu
npm install react react-dom react-router-dom lucide-react
```

React, react-dom, react-router-dom and lucide-react are peer dependencies: your app owns them, and Breu uses the copies
your app already has. Links, breadcrumbs, navigation and tabs use react-router-dom, so the app needs a router.

The package is ES modules only. It does not support `require()`, and it does not support server-side rendering.

## Set up

Import the styles once, at the start of the app. The tokens come first. `base.css` is optional: it sets
`box-sizing: border-box`, removes the page margin and gives the page the Breu background, text color and font.

```tsx
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastProvider, initTheme } from '@pontessx/breu'
import '@pontessx/breu/tokens.css'
import '@pontessx/breu/styles.css'
import '@pontessx/breu/base.css' // optional
import { App } from './App'

initTheme() // reads the saved choice, or the system setting, once, before the first render

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ToastProvider>
      <App />
    </ToastProvider>
  </BrowserRouter>,
)
```

Breu uses the fonts Archivo and Geist Mono. Load them in the head of your page:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap" rel="stylesheet" />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400..700&display=swap" rel="stylesheet" />
```

## Use

Everything is a named import, with its types.

```tsx
import { Button, Card, setTheme, useTheme } from '@pontessx/breu'

export function Page() {
  const theme = useTheme()

  return (
    <Card>
      <Card.Body>
        <Card.Heading to="/account">Account</Card.Heading>
        <Card.Description>Current theme: {theme}</Card.Description>
      </Card.Body>
      <Card.Footer>
        <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Switch theme</Button>
      </Card.Footer>
    </Card>
  )
}
```

The tokens are plain CSS variables, so any style in your app can use them, like `var(--color-text)`.

## What is in the package

- Components, from `Button` and `TextInput` to `Table`, `Dialog` and `AppShell`, each with its compound parts.
- Hooks, like `useDisclosure`, `useFocusTrap`, `useMediaQuery`, `useToast` and `useConfirm`.
- The theme API: `initTheme`, `setTheme`, `getTheme`, `subscribeTheme` and `useTheme`.
- Three CSS files: `tokens.css`, `styles.css` and `base.css`.

## License

Proprietary. All rights reserved. No one may use, copy, modify or distribute this software without the author's written
permission. See the `LICENSE` file.

## Development

This repository is the source of the package, and also of its documentation site and Storybook.

```bash
npm install
npm run dev              # documentation site
npm run storybook        # Storybook at http://localhost:6006
npm test                 # every story is a test
npm run build:library    # builds the package into dist-library/
```

The code follows Atomic Design:

```
src/
├── components/
│   ├── atoms/       smallest pieces: button, field, label
│   ├── molecules/   a few atoms together: a field with a label and an error
│   ├── organisms/   complete blocks: header, table, form
│   └── templates/   page layout, without real data
├── pages/           templates with content, one folder per page
├── routes/          router.tsx: the paths of the pages
├── foundations/     stories of the tokens
├── index.ts         the public entry of the package
└── styles/          global styles in Sass (_breu.scss: shortcuts to the tokens)
    └── tokens/      the Breu tokens (tokens.css and _tokens.scss)
```
