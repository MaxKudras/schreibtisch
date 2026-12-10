// Kopiert die benötigten Three.js-Dateien aus node_modules nach vendor/three.
// Aufruf: npm run vendor  (nach `npm install`, z. B. beim Versions-Update)
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules/three');
const dst = join(root, 'vendor/three');

const files = [
  'build/three.module.js',
  'build/three.core.js',
  'examples/jsm/controls/OrbitControls.js',
  'examples/jsm/environments/RoomEnvironment.js',
  'examples/jsm/renderers/CSS2DRenderer.js',
  'examples/jsm/utils/BufferGeometryUtils.js',
  'examples/jsm/geometries/RoundedBoxGeometry.js',
  'LICENSE',
];

rmSync(dst, { recursive: true, force: true });
for (const f of files) {
  if (!existsSync(join(src, f))) continue; // three.core.js gibt es erst ab r17x
  const out = join(dst, f.replace('examples/jsm/', 'addons/'));
  mkdirSync(dirname(out), { recursive: true });
  cpSync(join(src, f), out);
}
console.log(`three.js nach ${dst} kopiert (${files.length} Dateien)`);
