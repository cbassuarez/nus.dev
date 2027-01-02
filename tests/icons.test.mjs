import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SITE} from '../scripts/layout.mjs';
import icons from '../scripts/pages/icons.mjs';

const read = name => readFileSync(new URL('../' + name, import.meta.url));
const html = read('icons/index.html').toString();
const kit = name => read('assets/icon-kit/' + name);

test('the installed app can point directly at a self-contained icon guide', () => {
  const canonical = SITE.url + '/icons/';
  assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'));
  assert.ok(read('sitemap.xml').includes('<loc>' + canonical + '</loc>'));
  assert.ok(html.includes(icons.body), 'rebuild icons/index.html');
  assert.ok(html.includes(icons.head), 'refresh the versioned preview assets');
  assert.match(icons.body, /href="\.\.\/assets\/icon-kit\/nus-standard.zip" download/);
  assert.match(icons.body, /href="\.\.\/assets\/icon-kit\/proof.html" data-no-swup/);
  assert.equal(kit('nus-standard.zip').toString('hex', 0, 4), '504b0304');
});

test('each Standard face pairs a rendered sample with its editable layers and matching download', () => {
  const {faces} = JSON.parse(kit('geometry.json'));
  const options = [...icons.body.matchAll(/<option value="([^"]+)"(?: selected)?>([^<]+)<\/option>/g)];
  assert.equal(options.length, 6);
  assert.deepEqual(options.map(m => m[1]).sort(), Object.keys(faces).sort());
  for (const [, key, label] of options) {
    assert.equal(label, faces[key].name);
    assert.ok(icons.head.includes('option[value="' + key + '"]:checked) [data-face="' + key + '"]'));
    const source = kit(key + '.svg').toString();
    assert.equal(source.match(/inkscape:groupmode="layer"/g).length, 3);
    assert.ok(source.includes(faces[key].path));
    assert.ok(icons.body.includes('download="' + key + '.svg" href="../assets/icon-kit/' + key + '.svg"'));
    assert.ok(icons.body.includes(`<img src="../assets/icon-kit/reference/${key}.png" width="256" height="256" alt="" data-face="${key}">`));
    assert.ok(icons.body.includes(`<a data-face="${key}" download="${key}.svg"`));
  }
});

test('one launch animation uses the Dock order and the proof checks both backgrounds', () => {
  assert.equal(icons.body.match(/<nus-specimen>/g).length, 1);
  assert.deepEqual([...icons.body.matchAll(/<img [^>]*data-face="([^"]+)"/g)].map(m => m[1]),
    ['plex','silkscreen','plex-italic','bungee','rubik','newsreader']);
  assert.ok(icons.body.includes('<option value="newsreader" selected>'));
  assert.match(icons.head, /icon-kit\.js\?v=/);
  const proof = kit('proof.html').toString();
  assert.match(proof, /256, 128, 64, 32, 16/);
  for (const theme of ['Paper', 'Ink']) assert.ok(proof.includes('<h2>' + theme + '</h2>'));
});

test('submissions use the public nus fork and compare workflow', () => {
  for (const path of ['/fork', '/compare?expand=1']) {
    assert.ok(icons.body.includes('href="' + SITE.repo + path + '"'));
  }
  assert.ok(icons.body.replaceAll('<wbr>', '').includes('design/icon-submissions/soft-serif/'));
  assert.deepEqual([...icons.body.matchAll(/<dt>(.*?)<\/dt>/g)].map(m => m[1]), ['preview.png', 'source.svg', 'README.md']);
  assert.ok(!icons.body.includes('<form'));
});
