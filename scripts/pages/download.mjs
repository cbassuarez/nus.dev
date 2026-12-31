import { icon, SITE } from '../layout.mjs';
import { TARGETS } from '../../assets/js/releases.js';

const LOGOS = { macos: 'brands/apple', windows: 'brands/windows', linux: 'brands/linux' };

/* One tile per published target. The first is checked so the page works
   before the script runs; releases.js then checks the visitor's own OS. */
const tiles = TARGETS.map(([id, os, arch], i) => `
        <label class="platform-tile">
          <input type="radio" name="platform" value="${id}"${i === 0 ? ' checked' : ''}>
          <span class="platform-tile__here" data-detected hidden>Detected</span>
          <span class="platform-tile__logo">${icon(LOGOS[id.split('-')[0]])}</span>
          <span class="platform-tile__dot" aria-hidden="true"></span>
          <span class="platform-tile__os">${os}</span>
          <span class="platform-tile__arch">${arch}</span>
          <span class="platform-tile__pkg" data-tile-pkg>Checking…</span>
        </label>`).join('');

/* A command, and the button that copies it (install.js). */
const copy = `<button class="copy" type="button" data-copy aria-label="Copy command">${icon('copy')}<span>Copy</span></button>`;

export default {
  title: 'Download', path: '/download/', depth: 1,
  description: 'Get nus for macOS, Windows and Linux. Published releases, signing details, checksums and installation instructions in one place.',
  module: "import { mountDownloads } from '../assets/js/releases.js'; mountDownloads();",
  body: `
<section class="section install-hero" id="get"><div class="section__in">
  <p class="cap">nus / downloads</p>
  <h1>Make yourself<br><em>at home.</em></h1>
  <p class="lede">Paste this into the terminal you have now.<br>It’s the last thing you’ll ask of it.</p>
  <div class="cmd" data-cmd>
    <div class="cmd__tabs" role="tablist" aria-label="Your system" data-cmd-tabs hidden>
      <button type="button" role="tab" aria-selected="true" data-cmd-tab="unix">macOS · Linux</button><button type="button" role="tab" aria-selected="false" data-cmd-tab="windows">Windows</button>
    </div>
    <div class="cmd__line" data-cmd-panel="unix"><span class="cmd__os">macOS · Linux</span><span class="cmd__prompt" aria-hidden="true">$</span><code>curl -fsSL ${SITE.url}/install.sh | sh</code>${copy}</div>
    <div class="cmd__line" data-cmd-panel="windows"><span class="cmd__os">Windows</span><span class="cmd__prompt" aria-hidden="true">&gt;</span><code>irm ${SITE.url}/install.ps1 | iex</code>${copy}</div>
  </div>
  <p class="small dim install-hero__note">The installer prefers stable releases and checks the download against <code>SHA256SUMS.txt</code>. It installs the Mac app, runs the signed Windows installer or sets up Linux for your account. Debian and Ubuntu use <code>apt</code> and ask for <code>sudo</code>. Read the <a href="${SITE.url}/install.sh">shell script</a> or <a href="${SITE.url}/install.ps1">PowerShell script</a> first.</p>
  <p class="small dim"><code>NUS_CHANNEL=preview</code> takes the preview channel when a stable exists; <code>NUS_VERSION=v0.0.1</code> pins a tag; <code>NUS_USER=1</code> installs on Linux for your account only, without apt or <code>sudo</code>. On Windows, set them as <code>$env:</code> variables first.</p>
</div></section>
<section class="section" id="install"><div class="section__in">
  <div class="sectionhead"><h2>Package managers</h2><span class="cap">Homebrew · winget · apt</span></div>
  <p>For the current stable build, use the installer above or <a href="#download">download a package</a>. Homebrew, winget and the apt repository can lag behind GitHub Releases. Debian and Ubuntu users can install the <a href="${SITE.repo}/releases/latest">latest .deb</a> directly with apt.</p>
</div></section>
<div class="download-body" data-downloads>
<section class="section" id="download"><div class="section__in">
  <div class="sectionhead"><h2>Or download it.</h2><span class="cap">Pick a build</span></div>
  <div class="download-workbench">
    <div class="download-choice">
      <fieldset class="channel-picker"><legend>Release channel</legend>
        <label><input type="radio" name="channel" value="stable" checked> Stable</label>
        <label><input type="radio" name="channel" value="preview"> Preview</label>
      </fieldset>
      <p class="small dim">Choose Stable for everyday use. Preview builds may have different signing and update requirements.</p>
      <fieldset class="platform-tiles" data-target><legend class="cap">Your machine</legend>
        <div class="platform-tiles__grid">${tiles}
        </div>
      </fieldset>
      <p class="small dim" data-platform-note>Apple silicon only on the Mac; Intel Macs are not a target.</p>
      <a class="btn btn--fill download-primary" data-download hidden>Download nus</a>
      <p class="download-status small" data-status role="status" aria-live="polite">Checking published releases…</p>
      <div class="row"><a data-notes href="${SITE.repo}/releases">Release notes ↗</a><button class="text-button" data-retry>Check again</button></div>
      <noscript><p>JavaScript is off. <a href="${SITE.repo}/releases">Download from GitHub Releases</a>; each release includes signing information and checksums.</p></noscript>
    </div>
    <div class="download-receipt">
      <p class="cap">02 / The release record</p>
      <dl><div><dt>Version</dt><dd data-version>Checking…</dd></div><div><dt>Published</dt><dd data-date>—</dd></div><div><dt>Signing</dt><dd data-signing>Shown with each published package</dd></div><div><dt>Licence</dt><dd><a href="${SITE.repo}/blob/main/LICENSE">MIT · source available</a></dd></div><div><dt>Delivery</dt><dd>Direct from GitHub Releases</dd></div></dl>
      <details data-hash-section hidden><summary>Verify your download</summary><p class="small">Compare your archive’s SHA-256 with this release record.</p><code class="download-hash" data-hash></code><button class="text-button" data-copy>Copy SHA-256</button><p class="small">macOS / Linux: <code>shasum -a 256 filename</code><br>PowerShell: <code>Get-FileHash filename -Algorithm SHA256</code></p></details>
    </div>
  </div>
</div></section>
<section class="section"><div class="section__in">
  <div class="sectionhead"><h2>Up and running.</h2><span class="cap">Installation</span></div>
    <div data-install="macos"><ol class="install-steps"><li>Unzip the complete download.</li><li>Move <strong>nus.app</strong> into Applications.</li><li>For an unnotarized preview, macOS may require <b>System Settings</b> › <b>Privacy &amp; Security</b> › <b>Open Anyway</b>.</li><li>Open <i>nus</i> and choose your shell. Your existing shell configuration comes with you.</li></ol><p class="dim small">Check the package record above for the selected build’s signing and notarization status. The one-line installer above also puts the <code>nus</code> command on your PATH.</p></div>
  <div data-install="windows" hidden><ol class="install-steps"><li>Run the downloaded <strong>setup</strong> file. It installs for your user and asks for no administrator rights.</li><li>Choose where nus goes, and whether to add the <code>nus</code> command to PATH, list nus as a browser, or put an icon on your desktop.</li><li>Open nus and choose your shell. Settings are stored in your user profile, and updates arrive inside the app.</li></ol><p class="dim small">The package record states whether this build is signed; if it is not, Windows may show a SmartScreen warning. Windows signing uses a separate certificate from Apple. A portable ZIP is on the <a href="${SITE.repo}/releases">release page</a> for the rare case you want to run nus from a folder.</p></div>
  <div data-install="linux" hidden><ol class="install-steps"><li>On Debian or Ubuntu, use the <a href="#get">one-line installer</a> or download the <code>.deb</code> from the selected release’s assets. Run <code>sudo apt install ./filename.deb</code> in the download folder, replacing <code>filename.deb</code> with the exact file name. Repeat with a newer package to update.</li><li>Anywhere else, extract the archive and run <code>./install-desktop.sh</code>. It installs nus for your account, adds it to your applications and puts the <code>nus</code> command in <code>~/.local/bin</code>; the extracted folder can go afterwards. If your system blocks Chromium’s sandbox, it prints the one <code>sudo</code> command that allows it.</li><li>Open nus from your applications, or run <code>nus</code>.</li></ol><p class="dim small">Requires glibc 2.35 or newer, GTK 3, NSS, ALSA and a working Vulkan driver. Ubuntu 22.04 is the packaging baseline. Wayland and X11 behavior depends on your desktop; report issues with the compositor and graphics driver noted.</p></div>
</div></section>
<section class="section"><div class="section__in">
  <div class="sectionhead"><h2>Every package, together.</h2><span class="cap">Selected channel</span></div>
  <div class="tablewrap"><table><thead><tr><th>Platform</th><th>Processor</th><th>Version</th><th>Signing</th><th>Package</th></tr></thead><tbody data-packages></tbody></table></div>
  <p class="small dim">A download appears only after it is published with a checksum. If this page cannot reach GitHub, <a href="${SITE.repo}/releases">the release archive</a> is the source of record.</p>
</div></section>
</div>`
};
