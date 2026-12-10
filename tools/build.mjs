// Baut dist/index.html: EINE Datei mit allem (JS + CSS + Three.js) eingebettet.
// - keine Import-Map, keine ES-Module → läuft auch auf altem iOS-Safari
// - Syntax auf ES2017/Safari 12 heruntergebrochen
// - lässt sich überall hosten oder direkt verschicken
// Aufruf: npm run build
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = ['es2017']; // ≈ Safari 11+ (Syntax); Safari-spezifische Targets lehnt esbuild wegen Destructuring-Bugs ab

const js = await build({
  entryPoints: [join(root, 'src/main.js')],
  bundle: true, write: false, format: 'iife', minify: true, target, legalComments: 'none',
  alias: {
    three: join(root, 'vendor/three/build/three.module.js'),
  },
  plugins: [{
    name: 'three-addons',
    setup(b) {
      b.onResolve({ filter: /^three\/addons\// }, (a) => ({ path: join(root, 'vendor/three/addons', a.path.slice('three/addons/'.length)) }));
    },
  }],
});
const css = await build({
  entryPoints: [join(root, 'src/style.css')], bundle: true, write: false, minify: true, target: ['safari12', 'ios12'],
});

let html = readFileSync(join(root, 'index.html'), 'utf8');
html = html
  .replace(/<script type="importmap">[\s\S]*?<\/script>\s*/, '')
  .replace(/<link rel="stylesheet" href="src\/style.css" \/>/, () => `<style>${css.outputFiles[0].text}</style>`)
  .replace(/<script type="module" src="src\/main.js"><\/script>/, () => `<script>${js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>`);
if (html.includes('src/main.js') || html.includes('importmap')) throw new Error('Ersetzen in index.html fehlgeschlagen');

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/index.html'), html);
console.log(`dist/index.html gebaut (${(html.length / 1024).toFixed(0)} KB)`);
