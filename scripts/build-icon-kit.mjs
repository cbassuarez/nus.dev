#!/usr/bin/env node
// Run with Node 18+ and Info-ZIP. No build of the desktop app is required.
// The optional --app path updates the checked-in reference renders from nus.
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('..', import.meta.url));
const kit = join(site, 'assets/icon-kit');
const args = process.argv.slice(2);
const verify = args.includes('--check');
const app = args.includes('--app') ? resolve(args[args.indexOf('--app') + 1]) : null;
const entries = new Map();
function add(name, source) {
  const bytes = Buffer.from(source);
  entries.set(name, bytes);
  const path = join(kit, name);
  if (verify) {
    assert(bytes.equals(readFileSync(path)), 'Stale kit file ' + name);
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, bytes);
  }
}

// Native startup order in nus-render::dock_icon::Face::ALL.
const names = ['plex', 'silkscreen', 'plex-italic', 'bungee', 'rubik', 'newsreader'];
const geometry = JSON.parse(readFileSync(join(kit, 'geometry.json'), 'utf8'));
const paths = [...readFileSync(join(site, 'assets/icon/nus.svg'), 'utf8')
  .matchAll(/<path\s+d="([^"]+)"/g)].map(match => match[1]);
assert.equal(paths.length, 4, 'Expected the native clip, rear arc, letter and front arc');
const [clip, rear, original, front] = paths;
assert.equal(geometry.frame, 512);
assert.equal(geometry.faces.newsreader.path, original);
assert.deepEqual(Object.keys(geometry.faces).sort(), [...names].sort());
const signal = '#c8102e';
const layer = (id, label, element) =>
  `  <g id="${id}" inkscape:groupmode="layer" inkscape:label="${label}">
    <title>${label}</title>
    ${element}
  </g>`;

for (const [index, name] of names.entries()) {
  const face = geometry.faces[name];
  assert.match(face.name, /^[\w ]+$/);
  assert.match(face.path, /^M[MLQCZ\d. -]+Z$/);
  const id = 'nus-' + name;
  add(name + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="1024" height="1024" viewBox="0 0 512 512">
  <title>nus Standard · ${face.name}</title>
  <desc>Editable construction drawing. Replace the outlined letter inside the middle layer. Recolor both orbit paths together.</desc>
  <defs>
    <clipPath id="${id}-edge" clipPathUnits="userSpaceOnUse">
      <path d="${clip}"/>
    </clipPath>
  </defs>
${layer(id + '-back', '01 · Orbit behind', `<path fill="${signal}" d="${rear}"/>`)}
${layer(id + '-letter', '02 · Letter', `<g clip-path="url(#${id}-edge)">
      <path id="${id}-n" fill="#ffffff" stroke="#141414" stroke-width="7" stroke-linejoin="round" d="${face.path}"/>
    </g>`)}
${layer(id + '-front', '03 · Orbit in front', `<path fill="${signal}" d="${front}"/>`)}
</svg>
`);
  const ref = 'reference/' + name + '.png';
  const bytes = readFileSync(app ? join(app, 'assets/icon/dock/face-' + index + '.png') : join(kit, ref));
  assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16), 256);
  assert.equal(bytes.readUInt32BE(20), 256);
  assert.equal(bytes[25], 6, 'Expected RGBA');
  add(ref, bytes);
}
add('LICENSE.txt', readFileSync(join(site, 'LICENSE')));
for (const family of ['Bungee','IBMPlexMono','Newsreader','RubikMonoOne','Silkscreen']) {
  const license = 'OFL-' + family + '.txt';
  const text = readFileSync(join(app || site, 'assets/fonts', license), 'utf8');
  add('licenses/' + license, text.replaceAll('\r\n', '\n').replace(/[ \t]+$/gm, ''));
}
for (const name of ['geometry.json', 'proof.html', 'README.md']) {
  entries.set(name, readFileSync(join(kit, name)));
}

// Pack only known inputs and fix timestamps, order and attributes. A rebuild
// must never pick up the user's design drafts or an old copy of the archive.
const stage = mkdtempSync(join(tmpdir(), 'nus-standard-'));
try {
  const paths = [];
  for (const [name, bytes] of entries) {
    const file = 'nus-standard/' + name;
    const dest = join(stage, file);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, bytes, { mode: 0o644 });
    utimesSync(dest, 946684800, 946684800);
    paths.push(file);
  }
  const zip = 'nus-standard.zip';
  execFileSync('zip', ['-X', '-q', zip, ...paths.sort()], {
    cwd: stage, env: { PATH: process.env.PATH, COPYFILE_DISABLE: '1', TZ: 'UTC' }
  });
  const bytes = readFileSync(join(stage, zip));
  if (verify) {
    assert(bytes.equals(readFileSync(join(kit, zip))), 'Rebuild the icon kit with node scripts/build-icon-kit.mjs');
  } else {
    writeFileSync(join(kit, zip), bytes);
  }
  console.log(`nus Standard · ${paths.length} files · ${bytes.length} bytes · ${verify ? 'verified' : 'built'}`);
} finally {
  rmSync(stage, { recursive: true, force: true });
}
