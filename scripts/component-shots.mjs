// Tira as fotos dos componentes para os cards de /components, com o Chrome em modo headless.
// Uso: com `npm run dev` ligado, `node scripts/component-shots.mjs [slug ...]`.
// Grava src/assets/components/<slug>.webp (tema claro) e <slug>-dark.webp (tema escuro).
// O Chrome só grava PNG: a foto é convertida para WebP sem perdas com o Pillow (python). Sem ele, o PNG fica no lugar.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE = process.env.BASE_URL ?? 'http://localhost:5173'
const OUT = resolve('src/assets/components')
// A página já aplica zoom 2 num quadro 16:10. O Chrome headless não abre janelas menores que uns 500 de largura,
// por isso a janela tem o tamanho final da foto.
const WIDTH = 800
const HEIGHT = 500

const slugs = process.argv.slice(2)
if (!slugs.length) {
  console.error('Passe os slugs: node scripts/component-shots.mjs button actionbar')
  process.exit(1)
}
if (!existsSync(CHROME)) {
  console.error(`Chrome não encontrado em ${CHROME}. Defina CHROME_PATH.`)
  process.exit(1)
}
mkdirSync(OUT, { recursive: true })

for (const slug of slugs) {
  for (const theme of ['light', 'dark']) {
    const name = `${slug}${theme === 'dark' ? '-dark' : ''}`
    const file = resolve(OUT, `${name}.png`)
    execFileSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        `--window-size=${WIDTH},${HEIGHT}`,
        '--force-device-scale-factor=1',
        '--virtual-time-budget=5000',
        `--screenshot=${file}`,
        `${BASE}/__shots/${slug}?theme=${theme}`,
      ],
      { stdio: 'ignore' },
    )
    try {
      execFileSync('python', ['-I', '-c', "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], 'WEBP', lossless=True, method=6)", file, file.replace(/\.png$/, '.webp')], { stdio: 'ignore' })
      rmSync(file)
      console.log('ok', file.replace(/\.png$/, '.webp'))
    } catch {
      console.log('ok (png, sem conversão)', file)
    }
  }
}
