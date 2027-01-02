import {readFileSync} from 'node:fs';
import {assetVersion, icon, SITE, soundControl} from '../layout.mjs';

const kit = '../assets/icon-kit';
const geometry = new URL('../../assets/icon-kit/geometry.json', import.meta.url);
const {faces} = JSON.parse(readFileSync(geometry, 'utf8'));
// Keep the launch order from nus-render::dock_icon::Face::ALL.
const order = ['plex', 'silkscreen', 'plex-italic', 'bungee', 'rubik', 'newsreader'];
const stock = 'newsreader';
const options = order.map(key =>
  `<option value="${key}"${key === stock ? ' selected' : ''}>${faces[key].name}</option>`).join('\n');
const samples = order.map(key => `<img src="${kit}/reference/${key}.png" width="256" height="256" alt="" data-face="${key}">`).join('\n');
const drawings = order.map(key =>
  `<a data-face="${key}" download="${key}.svg" href="${kit}/${key}.svg" aria-label="Download ${faces[key].name} SVG">SVG ${icon('download-simple')}</a>`).join('\n');

// Keep the drawing and its download in sync even without JavaScript.
const states = order.map(key =>
  `nus-specimen:has(option[value="${key}"]:checked) [data-face="${key}"] {display:inline-flex}`).join('\n');

export default {
  title: 'App icon kit',
  description: 'Draw an n for nus. Download the layered SVGs, preview your icon and submit it on GitHub.',
  depth: 1,
  path: '/icons/',
  bodyClass: 'icon-page',
  chrome: {
    header: `<header class="kit-head">
      <a href="../" aria-label="nus home" class="wordmark">nus</a>
      <div class="controls">
        ${soundControl()}
        <button type="button" class="iconbtn" data-theme-toggle aria-label="Switch theme">
          <span data-sun hidden>${icon('sun')}</span><span data-moon>${icon('moon')}</span>
        </button>
      </div>
    </header>`,
    footer: ''
  },
  head: `<link rel="stylesheet" href="../assets/css/icons.css?v=${assetVersion('assets/css/icons.css')}">
<style>
@supports selector(:has(option:checked)) {
  nus-specimen [data-face] {display:none}
  ${states}
}
</style>
<script defer src="../assets/js/icon-kit.js?v=${assetVersion('assets/js/icon-kit.js')}"></script>\n`,
  body: `<article class="kit">
  <nus-specimen>
    <div class="kit-sample" role="img" aria-label="The nus app icon">
      ${samples}
    </div>
    <div class="kit-controls">
      <button hidden type="button" aria-label="Replay the six letters" title="Replay">${icon('arrow-counter-clockwise')}</button>
      <select id="inkit-style" aria-label="Letter">${options}</select>
      ${drawings}
    </div>
  </nus-specimen>
  <div class="kit-copy">
    <h1>Draw an n for nus</h1>
    <p>Open one of the six SVGs. Edit the letter in the middle layer and leave the red orbit in place.</p>
    <p><a href="${kit}/proof.html" data-no-swup>Preview your icon</a> at 16 px on light and dark backgrounds. Your file stays on this device.</p>
    <a class="kit-download" href="${kit}/nus-standard.zip" download="nus-standard.zip">${icon('download-simple')} Download the kit</a>
    <details id="submit">
      <summary>How to submit</summary>
      <p><a href="${SITE.repo}/fork">Fork nus</a> and create a branch. Give your design a short name and put these files in its folder.</p>
      <code class="kit-path">design/<wbr>icon-submissions/<wbr>soft-serif/</code>
      <dl>
        <div><dt>preview.png</dt><dd>Transparent, 1024 × 1024 px</dd></div>
        <div><dt>source.svg</dt><dd>Separate layers with outlined type</dd></div>
        <div><dt>README.md</dt><dd>Name your design, credit the artist and describe your changes. Include the rights and licenses for all artwork and fonts.</dd></div>
      </dl>
      <p><a href="${SITE.repo}/compare?expand=1">Compare across forks</a> and open a public pull request against <code>cbassuarez/nus</code> on <code>main</code>. Selected designs appear in Look → App Icon.</p>
    </details>
  </div>
</article>`
};
