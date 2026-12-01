// Lavaduct guides and comparisons. Facts come from the product page
// (/lavaduct/), DESIGN.md, the app repo (Wodiom/Lavaduct-app) and the
// converter's wiki (Tested Extensions, Limitations and FAQ).
// Rendered by assets/guides/build.mjs.

const A = '/lavaduct/assets/';
const G = '/lavaduct/guides/';
const V = '/lavaduct/vs/';
const DOCS = '/lavaduct-cli/docs/';

export default {
  dir: '/lavaduct/',
  name: 'Lavaduct',
  cli: false,
  theme: { canvas: '#0F0907', surface: '#170F0C', elevated: '#1E1612', card: '#251B16', ink: '#F7EEE8', body: '#B7A79E', mute: '#94857C', accent: '#EF7A3B', onAccent: '#1F0A05' },
  mark: { src: A + 'lavaduct-mark.png', w: 25, h: 24 },
  icon: A + 'lavaduct-appicon-dark-320.png',
  og: A + 'lavaduct-og.jpg',
  ogAlt: 'Lavaduct\'s window with Google Translate installed in Firefox, and Dark Reader and uBlock Origin Lite under Recently converted.',
  primary: { label: 'Download', href: 'https://github.com/Wodiom/Lavaduct-app/releases/latest' },
  secondary: { label: 'Pricing', href: '/lavaduct/#pricing' },
  pitch: 'Lavaduct turns a Chrome extension into a Firefox add-on that stays installed after Firefox quits, release Firefox included. For Windows, Linux and the Mac.',
  footerLinks: [
    ['Guides', '/lavaduct/guides/'],
    ['Privacy', '/lavaduct/privacy.html'],
    ['Terms', '/lavaduct/terms.html'],
    ['Security', '/lavaduct/security.html'],
    ['License', '/lavaduct/license.html'],
    ['Contact', 'mailto:support@wodiom.com'],
    ['Source', 'https://github.com/Wodiom/Lavaduct-app'],
    ['CLI', '/lavaduct-cli/'],
  ],

  hub: {
    title: 'Lavaduct guides: Chrome extensions in Firefox',
    description: 'How Firefox handles Chrome extensions, temporary and unsigned add-ons, CRX files and Chrome-only tools, plus how Lavaduct compares with other converters.',
    h1: 'Chrome extensions in Firefox',
    intro: 'Guides to getting Chrome extensions into Firefox, from the routes Firefox already has to the cases where you need a converter. Each one starts with what you can do for free.',
  },

  guides: [
    // ───────────────────────────────────────────── G1 pillar
    {
      slug: 'install-chrome-extensions-in-firefox',
      title: 'Can Firefox run Chrome extensions? How to install one',
      description: 'Firefox can\'t install from the Chrome Web Store directly. Check addons.mozilla.org first, test with about:debugging, or convert the extension with Lavaduct.',
      h1: 'How to install Chrome extensions in Firefox',
      crumb: 'Install Chrome extensions in Firefox',
      updated: '2026-12-01',
      answer: `<p>Firefox can't install anything from the Chrome Web Store directly. Start on addons.mozilla.org: many extensions publish their own Firefox version, and that is the best option when it exists. When there isn't one, you can load the Chrome package as a temporary add-on in <code>about:debugging</code>, which lasts until Firefox restarts, or convert it with Lavaduct, which keeps it installed in release Firefox.</p>`,
      media: { src: A + 'lavaduct-convert-poster.webp', video: A + 'lavaduct-convert.mp4', w: 1080, h: 1360, alt: 'Screen recording of Lavaduct: a Chrome Web Store link for Google Translate is pasted into the window, Convert and Install is pressed, and the card reads Installed in Firefox.', caption: 'Lavaduct converting Google Translate from a pasted store link.' },
      sections: [
        {
          h: 'Why Chrome extensions don\'t just work in Firefox',
          html: `<p>Both browsers use the WebExtensions format, so most of an extension's code would run. The package is the problem. Firefox wants a manifest with a Firefox add-on ID, and it runs extension backgrounds as event pages, where Chrome's Manifest V3 uses a service worker. Some Chrome APIs have no Firefox counterpart at all: side panels, offscreen documents and <code>externally_connectable</code> among them.</p>
<p>Then there's signing. Release Firefox installs only add-ons Mozilla has signed, so even a correctly rewritten package gets refused unless you load it as a temporary add-on.</p>`,
        },
        {
          h: 'Step 1: look for a Firefox version',
          html: `<ol>
<li>Note the extension's exact name and developer on its Chrome Web Store page.</li>
<li>Search <a href="https://addons.mozilla.org/firefox/">addons.mozilla.org</a> for that name.</li>
<li>Install the listing from the same developer. Compare the developer name and the user count, because anyone can copy a name.</li>
</ol>
<p>Password managers, ad blockers and most large tools have a Firefox build. If you're moving a whole set of extensions over, Firefox's import tool does this matching for you; <a href="${G}import-chrome-extensions-to-firefox/">importing Chrome extensions into Firefox</a> covers what it brings and what it skips.</p>`,
        },
        {
          h: 'Step 2: try it as a temporary add-on',
          html: `<p>Firefox's developer route accepts an unpacked extension folder:</p>
<ol>
<li>Unpack the extension's .crx file, or copy its folder out of a Chrome profile.</li>
<li>Open <code>about:debugging</code>, click This Firefox, then Load Temporary Add-on.</li>
<li>Select the <code>manifest.json</code> inside the folder.</li>
</ol>
<p>Mozilla's <a href="https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/">Extension Workshop</a> says a temporary add-on "remains installed until you remove it or restart Firefox". Many Chrome manifests also need editing before Firefox will load them, a background service worker being the usual reason. If the extension loads and you want it to survive a restart, see <a href="${G}keep-temporary-add-on-after-firefox-restart/">keeping a temporary add-on after a restart</a>.</p>`,
        },
        {
          h: 'Step 3: convert it with Lavaduct',
          html: `<p>Lavaduct is a desktop app for Windows, Linux and the Mac. It rewrites the extension for Firefox and keeps the result installed:</p>
<ol>
<li>Copy the extension's Chrome Web Store link and paste it anywhere in Lavaduct's window. A .crx, .zip or folder works too.</li>
<li>Press Convert &amp; Install.</li>
<li>Open Firefox. The add-on is there, in release Firefox, with nothing to sign or switch on.</li>
</ol>
<p>There's also a button for the store itself. Switch it on in Lavaduct's Settings and every extension page in the Chrome Web Store gets an Add to Firefox button when you browse it in Firefox. One click converts and installs the extension, and on an extension you've added the same button reads Remove from Firefox.</p>`,
          media: { src: A + 'lavaduct-store.webp', w: 2560, h: 712, alt: 'Dark Reader\'s page in the Chrome Web Store, open in Firefox, with Lavaduct\'s orange Add to Firefox button where Chrome\'s button would be.' },
        },
        {
          h: 'What changes inside the extension',
          html: `<p>Lavaduct rewrites the manifest and adds a small layer for the Chrome APIs Firefox lacks. A side panel opens in Firefox's sidebar. A service worker background becomes an event page. Offscreen pages run in a hidden frame, and Google sign-in through <code>getAuthToken</code> goes through Firefox's own sign-in window. Ad blockers need more blocking rules than Firefox allows an add-on, so Lavaduct raises the profile's limit from 30,000 to 330,000.</p>
<p>It handles Manifest V2 and V3. When an extension needs something Firefox can't do, the conversion stops and says why. You don't end up with an add-on that installs and then silently fails.</p>`,
        },
        {
          h: 'What it needs and costs',
          html: `<p>Firefox 153 or later, plus Windows 10 or later, Linux (AppImage or .deb), or macOS 13 or later. The free plan converts 2 extensions, and Lavaduct removes those after 7 days. The Firefox license is $19 once: unlimited conversions, extensions that stay, weekly updates from the Chrome Web Store, and use on 3 computers. Details are on the <a href="/lavaduct/#pricing">Lavaduct page</a>.</p>`,
        },
      ],
      faq: [
        ['Can you use Chrome extensions on Firefox?', '<p>Yes, with work. Firefox runs the same extension format, but it won\'t take a Chrome Web Store package as is. Either the developer publishes a Firefox version, or the package has to be rewritten and then either signed or reloaded at every start.</p>'],
        ['Does Chrome Store Foxified still do this?', `<p>No. Its own README has said since May 2019 that it doesn't work with current Firefox. <a href="${V}chrome-store-foxified/">Chrome Store Foxified compared with Lavaduct</a> covers what it did and what replaced it.</p>`],
        ['Do converted extensions get updates?', '<p>With a license, Lavaduct checks the Chrome Web Store every week and updates the extensions it installed from there. The free plan has no store updates.</p>'],
        ['Does it work in Zen, LibreWolf or Floorp?', `<p>Lavaduct lists Firefox builds only: Release, Beta, Developer Edition, Nightly, ESR, and the Snap and Flatpak builds on Linux. For Firefox forks, <a href="${V}crx-installer/">CRX Installer</a> is tested there and free.</p>`],
      ],
      related: ['import-chrome-extensions-to-firefox', 'keep-temporary-add-on-after-firefox-restart', 'chrome-store-foxified', 'crx-installer'],
    },

    // ───────────────────────────────────────────── G2 import
    {
      slug: 'import-chrome-extensions-to-firefox',
      title: 'Importing Chrome extensions into Firefox: what moves',
      description: 'Firefox\'s import tool installs matching Firefox versions of your Chrome extensions, skips the rest, and brings no settings. How to handle what\'s left over.',
      h1: 'Importing Chrome extensions into Firefox',
      crumb: 'Import Chrome extensions to Firefox',
      updated: '2026-12-01',
      answer: `<p>Firefox's import tool doesn't copy your Chrome extensions. It installs the Firefox version of each one that appears on Mozilla's list of matching pairs, and leaves the others behind without their settings. For the leftovers, search addons.mozilla.org by hand, then convert whatever has no Firefox version. Lavaduct doesn't import from Chrome: you add those extensions one at a time.</p>`,
      sections: [
        {
          h: 'What Firefox\'s import brings over',
          html: `<p>Firefox gained extension import in 2023. Instead of copying a Chrome extension, it looks the extension up in a list Mozilla keeps, where a Chrome Web Store ID is paired with the matching listing on addons.mozilla.org, and installs that Firefox listing. Mozilla's <a href="https://support.mozilla.org/kb/import-bookmarks-google-chrome">import guide</a> describes the option as "Chrome extensions that match similar Firefox versions". That has two results:</p>
<ul>
<li>Only extensions on the list come across. Popular extensions usually are; small or niche ones usually aren't.</li>
<li>Nothing from inside the extension comes with it. The Firefox version starts fresh, so you sign in again and redo filters, rules and shortcuts.</li>
</ul>`,
        },
        {
          h: 'Running the import',
          html: `<ol>
<li>Open Firefox Settings. Under General, find Import Browser Data and click Import Data.</li>
<li>Choose Chrome, and the Chrome profile you use if you have several.</li>
<li>Tick Extensions, plus anything else you want: bookmarks, passwords, history.</li>
<li>Finish the import. The matched extensions install from addons.mozilla.org.</li>
</ol>
<p>Chrome can stay installed. The import only reads its profile.</p>`,
        },
        {
          h: 'Find what didn\'t come over',
          html: `<p>Open <code>chrome://extensions</code> in Chrome next to <code>about:addons</code> in Firefox and compare the two lists. For each extension missing from Firefox, search addons.mozilla.org by name and check the developer. Some have a Firefox version under a slightly different name. Others have a replacement already built into Firefox: page translation is one, which makes many translator extensions unnecessary (the <a href="${G}google-translate-extension-firefox/">Google Translate guide</a> compares the two).</p>
<p>Write down whatever is still missing, with its Chrome Web Store link. That short list is what needs converting.</p>`,
        },
        {
          h: 'Converting the leftovers with Lavaduct',
          html: `<p>Lavaduct doesn't read your Chrome profile and has no way to bring a whole set across. You add each extension yourself, in one of two ways:</p>
<ul>
<li>Paste the extension's store link into Lavaduct's window and press Convert &amp; Install.</li>
<li>Switch on the Add to Firefox button in Lavaduct's Settings, open each link from your list in Firefox, and click the button on the store page.</li>
</ul>
<p>The button is quicker for a list. You stay in Firefox, the button turns into a progress bar while Lavaduct works, and it opens Lavaduct if Lavaduct isn't running. Each install counts as one conversion. The free plan covers 2 and removes them after 7 days, so a longer list needs the $19 Firefox license.</p>`,
          media: { src: A + 'lavaduct-step-progress.webp', w: 1040, h: 320, alt: 'The Add to Firefox button turned into a progress card: Adding to Firefox, Firefox keeps it from now on.' },
        },
        {
          h: 'Settings don\'t transfer either way',
          html: `<p>A converted extension also starts empty. Chrome keeps each extension's data inside its own profile, and neither Firefox nor Lavaduct reads it. Where an extension has its own backup, use it: export from Stylus, SponsorBlock or Dark Reader in Chrome, then import the file into the Firefox copy. Extensions tied to an account only need you to sign in again.</p>
<p>For anything else on your list, <a href="${G}install-chrome-extensions-in-firefox/">installing Chrome extensions in Firefox</a> goes through the options one extension at a time.</p>`,
        },
      ],
      faq: [
        ['Does Firefox import every Chrome extension?', '<p>No. It installs only extensions on Mozilla\'s list of Chrome and Firefox pairs, and it installs the Firefox listing rather than the Chrome code. Anything not on the list is skipped.</p>'],
        ['Can Lavaduct import all my Chrome extensions at once?', '<p>No. Lavaduct has no import from Chrome. You paste each store link, or click Add to Firefox on each store page.</p>'],
        ['Will my extension settings come over?', '<p>Not through Firefox\'s import or through Lavaduct. Use the extension\'s own export and import if it has one, or sign in again for account-based extensions.</p>'],
      ],
      related: ['install-chrome-extensions-in-firefox', 'google-translate-extension-firefox', 'convert-crx-to-xpi'],
    },

    // ───────────────────────────────────────────── G3 restart
    {
      slug: 'keep-temporary-add-on-after-firefox-restart',
      title: 'Why Firefox drops temporary add-ons after a restart',
      description: 'Add-ons loaded in about:debugging vanish when Firefox quits. Four ways to keep one: reload it, use Developer Edition, get it signed, or let Lavaduct reload it.',
      h1: 'Keep a temporary add-on after Firefox restarts',
      crumb: 'Temporary add-on removed on restart',
      updated: '2026-12-01',
      answer: `<p>Firefox removes every add-on loaded through <code>about:debugging</code> when it quits. That is by design, and no setting in release Firefox changes it. The free ways around it are reloading the add-on after each start, installing it unsigned in Developer Edition, Nightly or ESR, or getting it signed by Mozilla. Lavaduct does the reloading for you, a second or two after every Firefox start.</p>`,
      sections: [
        {
          h: 'Why it disappears',
          html: `<p>Temporary installation is a developer feature. Firefox reads the add-on from the folder you picked and forgets it at shutdown, because it was never signed or recorded as installed. Its data is a different story: the Extension Workshop notes that local storage persists "even if the extension is removed and the browser restarted". Load the same add-on again and it finds its settings, and usually its sign-in too.</p>
<p>So the fix is getting it loaded again at every start, or getting it installed properly.</p>`,
        },
        {
          h: 'Option 1: reload it by hand',
          html: `<ol>
<li>Keep the extension's folder where it is. Firefox reads it from there.</li>
<li>After each Firefox start, open <code>about:debugging</code> and click This Firefox.</li>
<li>Click Load Temporary Add-on and pick the same <code>manifest.json</code>.</li>
</ol>
<p>It works in every Firefox and takes half a minute. Developers often use Mozilla's <a href="https://extensionworkshop.com/documentation/develop/getting-started-with-web-ext/">web-ext</a> instead, whose <code>web-ext run</code> command starts Firefox with the add-on loaded.</p>`,
        },
        {
          h: 'Option 2: install it unsigned in another build',
          html: `<p>Firefox Developer Edition, Nightly and ESR let you turn signature checks off with <code>xpinstall.signatures.required</code> in <code>about:config</code>. Zip the extension's files (the manifest at the top of the zip, not inside a folder), rename the zip to .xpi, and install it from the gear menu in <code>about:addons</code> with Install Add-on From File. It then stays like any other add-on.</p>
<p>Release and Beta ignore that pref. <a href="${G}install-unsigned-add-on-in-firefox/">Installing an unsigned add-on</a> explains which builds honor it and why.</p>`,
        },
        {
          h: 'Option 3: get it signed by Mozilla',
          html: `<p>With a free developer account on addons.mozilla.org you can submit the add-on as unlisted. It's signed automatically, not published, and the signed .xpi installs in release Firefox for good. <code>web-ext sign</code> does the upload from the command line.</p>
<p>For your own add-on that's the proper route. For someone else's Chrome extension it often isn't. You upload their code under your account, so only submit what you're allowed to redistribute. Unlisted add-ons stay under <a href="https://extensionworkshop.com/documentation/publish/add-on-policies/">Mozilla's add-on policies</a> and can be reviewed and disabled later. From December 1, 2026 those policies require the source of any minified or machine-generated code, which most Chrome Web Store extensions contain and only their developer has.</p>`,
        },
        {
          h: 'Option 4: let Lavaduct reload it',
          html: `<p>Lavaduct is built for Chrome extensions. Give it a store link, a .crx, a .zip or a folder, and after converting it keeps the add-on loaded:</p>
<ul>
<li>A small agent starts with your computer. On the Mac it's a login item.</li>
<li>When Firefox opens a profile that has kept add-ons, the agent loads them through Firefox's developer tools connection, the same mechanism <code>about:debugging</code> uses, and then closes that connection.</li>
<li>The add-ons come back a second or two after Firefox opens, with their settings and data.</li>
</ul>
<p>To make that work, Lavaduct writes a few lines into the profile's <code>user.js</code>: two that keep each add-on's data from one start to the next, and the ones the developer tools connection needs. Removing your last add-on takes them out again. One thing Firefox still clears at every quit: blocking rules an extension adds only when you click something have to be added again.</p>`,
          media: { src: A + 'lavaduct-row-1.webp', w: 880, h: 92, alt: 'A row from Lavaduct\'s Recently converted list: Google Translate, version 2.0.18, with the Firefox icon.' },
        },
      ],
      faq: [
        ['Does a temporary add-on lose its settings on restart?', '<p>Usually not. Firefox keeps a temporary add-on\'s storage after it quits, so loading the same add-on again picks its settings back up.</p>'],
        ['Can about:config make a temporary add-on permanent?', `<p>Not in release or Beta Firefox, which ignore <code>xpinstall.signatures.required</code>. Developer Edition, Nightly and ESR honor it, and there you can install an unsigned .xpi instead. The <a href="${DOCS}limitations-and-faq/#1-release-firefox-installs-only-signed-add-ons">converter's limitations page</a> has the details.</p>`],
        ['Is leaving the developer tools connection open a risk?', '<p>Anything connected to it controls that Firefox, which is why Lavaduct opens it only for the second or two it takes to load your add-ons, then closes it.</p>'],
      ],
      related: ['install-unsigned-add-on-in-firefox', 'install-chrome-extensions-in-firefox', 'convert-crx-to-xpi'],
    },

    // ───────────────────────────────────────────── G4 unsigned
    {
      slug: 'install-unsigned-add-on-in-firefox',
      title: 'Installing an unsigned add-on in Firefox, by build',
      description: 'xpinstall.signatures.required works in Developer Edition, Nightly and ESR but does nothing in release Firefox. What each build allows and what to do instead.',
      h1: 'How to install an unsigned add-on in Firefox',
      crumb: 'Install an unsigned add-on',
      updated: '2026-12-01',
      answer: `<p>It depends on the build. Firefox Developer Edition, Nightly, ESR and the unbranded builds install unsigned add-ons once you set <code>xpinstall.signatures.required</code> to false in <code>about:config</code>. Release and Beta ignore that pref, so there you need Mozilla's signature or a temporary load. If the add-on started life as a Chrome extension, Lavaduct installs it in release Firefox without signing.</p>`,
      sections: [
        {
          h: 'Which builds honor the pref',
          html: `<p>Release and Beta are compiled with a flag called <code>MOZ_REQUIRE_SIGNING</code>, which makes the pref inert. You can set it to false and nothing changes.</p>`,
          table: {
            head: ['Firefox build', 'Signature pref set to false', 'Unsigned .xpi'],
            rows: [
              ['Release', 'Ignored', 'Refused'],
              ['Beta', 'Ignored', 'Refused'],
              ['Developer Edition', 'Honored', 'Installs'],
              ['Nightly', 'Honored', 'Installs'],
              ['ESR', 'Honored', 'Installs'],
              ['Unbranded builds', 'Honored', 'Installs'],
            ],
            note: 'Mozilla\'s <a href="https://support.mozilla.org/kb/add-on-signing-in-firefox">Add-on signing in Firefox</a> article covers the policy.',
          },
        },
        {
          h: 'Steps in Developer Edition, Nightly or ESR',
          html: `<ol>
<li>Install the build. It runs beside regular Firefox with its own profile, so your main browser is untouched.</li>
<li>Open <code>about:config</code>, accept the warning, search for <code>xpinstall.signatures.required</code> and set it to false.</li>
<li>Check the add-on's manifest has an ID under <code>browser_specific_settings.gecko.id</code>.</li>
<li>Open <code>about:addons</code>, click the gear, choose Install Add-on From File, and pick the .xpi.</li>
</ol>
<p>The add-on stays after restarts. ESR follows release on a slower schedule, so it's the steadiest choice if you want this for daily browsing.</p>`,
        },
        {
          h: 'When release Firefox says it couldn\'t verify the add-on',
          html: `<p>Opening an unsigned .xpi in release or Beta ends with Firefox refusing it as unverified. The pref won't help, as the table shows. What's left:</p>
<ul>
<li>Load it temporarily from <code>about:debugging</code>. It lasts until Firefox quits; <a href="${G}keep-temporary-add-on-after-firefox-restart/">this guide</a> covers ways to keep it.</li>
<li>Have it signed as an unlisted add-on through addons.mozilla.org, with a free developer account.</li>
<li>Patch Firefox itself. Some guides have you edit Firefox's <code>omni.ja</code> so release honors the pref. It changes Firefox's own program files and a Firefox update replaces that file, so it has to be redone.</li>
</ul>`,
        },
        {
          h: 'If the add-on is a Chrome extension',
          html: `<p>Many people hit the signing wall while trying to run a Chrome extension. In that case Lavaduct skips the whole question: release Firefox takes the converted add-on as it is, with nothing to sign and nothing to switch on in <code>about:config</code>. It doesn't turn signature checks off. Its agent loads the add-on through Firefox's developer tools connection a second or two after each start, and Firefox keeps the add-on's data in between.</p>
<p>It works with any of Firefox's own builds: Release, Beta, Developer Edition, Nightly, ESR, and the Snap and Flatpak builds on Linux. You choose the Firefox install and profile in Settings.</p>
<p>Lavaduct's inputs are a Chrome Web Store link, a .crx, a .zip or a folder. It isn't a general installer for unsigned Firefox .xpi files. If you're starting from a .crx, <a href="${G}convert-crx-to-xpi/">converting a CRX to XPI</a> explains what the conversion has to change.</p>`,
          media: { src: A + 'lavaduct-settings.webp', w: 1440, h: 1400, alt: 'Lavaduct\'s Settings, Extensions page: the Add to Firefox button on, weekly Chrome Web Store updates switched on, Firefox 160.0.1 as the install, the work profile, and Google Translate, Dark Reader and uBlock Origin Lite converted.' },
        },
      ],
      faq: [
        ['Why does xpinstall.signatures.required do nothing?', '<p>You\'re on release or Beta Firefox. Those builds are compiled with signing enforced, and the pref only works in Developer Edition, Nightly, ESR and unbranded builds.</p>'],
        ['Is Firefox ESR a good way to run unsigned add-ons?', '<p>Yes. ESR honors the pref and gets security fixes, though new features arrive later than in release.</p>'],
        ['Does Lavaduct turn off Firefox\'s signature checks?', '<p>No. It loads converted add-ons through Firefox\'s developer tools connection at each start, the way a temporary add-on is loaded, and changes nothing about signing.</p>'],
      ],
      related: ['keep-temporary-add-on-after-firefox-restart', 'convert-crx-to-xpi', 'install-chrome-extensions-in-firefox', 'crx-installer'],
    },

    // ───────────────────────────────────────────── G5 crx
    {
      slug: 'convert-crx-to-xpi',
      title: 'Convert a CRX to XPI for Firefox: what renaming misses',
      description: 'A .crx is a zip with a Chrome header and a Chrome manifest. Renaming it to .xpi fails. What the manifest needs, how to do it by hand, and how Lavaduct does it.',
      h1: 'Converting a CRX file to XPI for Firefox',
      crumb: 'Convert CRX to XPI',
      updated: '2026-12-01',
      answer: `<p>Renaming a .crx to .xpi doesn't produce a Firefox add-on. A .crx is a zip file with a Chrome header in front, and the manifest inside is written for Chrome. You have to strip the header, rewrite the manifest for Firefox, and then deal with signing, because release Firefox refuses an unsigned .xpi. Lavaduct takes the .crx directly, rewrites it, and keeps the result installed in release Firefox.</p>`,
      sections: [
        {
          h: 'What\'s inside each format',
          html: `<p>A .crx file starts with a short header: the magic bytes <code>Cr24</code>, a version number, and a signed block holding the extension's public key and Google's signatures. Everything after that is an ordinary zip. A Firefox .xpi is just a zip, with <code>manifest.json</code> at the top level and, once Mozilla has signed it, a signature folder inside.</p>
<p>So the file conversion is easy. The trouble is the contents.</p>`,
        },
        {
          h: 'Doing it by hand',
          html: `<ol>
<li>Unpack the .crx. Most unzip tools skip the header with a warning: <code>unzip extension.crx -d ext</code> usually works.</li>
<li>Edit <code>ext/manifest.json</code>. Add a Firefox ID, move a service worker background to <code>scripts</code>, turn <code>side_panel</code> into <code>sidebar_action</code>, and delete Chrome-only keys such as <code>key</code>, <code>update_url</code> and <code>minimum_chrome_version</code>.</li>
<li>Zip the contents of <code>ext</code>, not the folder itself, and name the file .xpi.</li>
<li>Install it: temporarily in any Firefox through <code>about:debugging</code>, or from file in Developer Edition, Nightly or ESR with signature checks off.</li>
</ol>
<p>The background change looks like this:</p>
<pre><code>"background": { "service_worker": "background.js" }

"background": { "scripts": ["background.js"] },
"browser_specific_settings": {
  "gecko": { "id": "my-extension@example.com", "strict_min_version": "153.0" }
}</code></pre>
<p>If the worker loads other files with <code>importScripts</code>, list them before it in <code>scripts</code>. The manifest edits don't touch the code, so calls to <code>chrome.sidePanel</code>, <code>chrome.offscreen</code> or <code>chrome.identity.getAuthToken</code> still fail in Firefox.</p>`,
        },
        {
          h: 'Why online CRX to XPI converters fall short',
          html: `<p>Several websites offer CRX to XPI as a file conversion. Changing the container doesn't rewrite the manifest, so Firefox usually rejects the result, and a site can't sign it, so release Firefox refuses it anyway. You'd also be installing code that passed through someone else's server. gHacks gives the same advice in its <a href="https://www.ghacks.net/2016/05/23/install-google-chrome-extensions-firefox/">Chrome extensions in Firefox</a> guide: skip them.</p>`,
        },
        {
          h: 'Converting a .crx with Lavaduct',
          html: `<p>In Lavaduct, choose the .crx (a .zip or an unpacked folder works too) and press Convert &amp; Install. Lavaduct does the manifest rewrite above and more:</p>
<ul>
<li>It reads the public key from the CRX header, so the add-on keeps the extension's Chrome ID. Websites and desktop apps that recognize the extension by that ID keep working. A plain .zip may not carry the key.</li>
<li>It fills in Chrome APIs Firefox lacks: side panels in the sidebar, offscreen pages in a hidden frame, <code>getAuthToken</code> through a sign-in window, and a page bridge for <code>externally_connectable</code>.</li>
<li>It installs the result into your Firefox profile, and its agent loads it again every time Firefox starts.</li>
</ul>
<p>When you have the store link, paste that instead and Lavaduct downloads the .crx itself. Use a file when you need an older version or the extension has left the store.</p>`,
          media: { src: A + 'lavaduct-convert-end.webp', w: 1080, h: 1360, alt: 'Lavaduct\'s window after a conversion: Google Translate installed in Firefox, with Google Translate, Dark Reader and uBlock Origin Lite under Recently converted.' },
        },
      ],
      faq: [
        ['Can I rename a .crx to .xpi?', '<p>Firefox may unzip it, but the Chrome manifest inside is usually refused, and release Firefox won\'t install an unsigned .xpi either way.</p>'],
        ['Are online CRX to XPI converters safe?', '<p>They can\'t give you a signed add-on, and you have to trust the site with the code you install. Converting on your own computer avoids that.</p>'],
        ['Does a converted add-on keep the Chrome extension ID?', `<p>With Lavaduct, yes, when the input has the extension's key: a .crx or a store download does. The ID matters for sign-in flows and for apps that talk to the extension. The converter's <a href="${DOCS}limitations-and-faq/">limitations page</a> lists what depends on it.</p>`],
      ],
      related: ['install-unsigned-add-on-in-firefox', 'install-chrome-extensions-in-firefox', 'keep-temporary-add-on-after-firefox-restart', 'crx-installer'],
    },

    // ───────────────────────────────────────────── G6 Google Translate
    {
      slug: 'google-translate-extension-firefox',
      title: 'Google Translate\'s Chrome extension in Firefox',
      description: 'Google makes no Translate add-on for Firefox. Firefox translates pages itself, and Lavaduct converts Google\'s own extension. What was tested and what wasn\'t.',
      h1: 'Using the Google Translate extension in Firefox',
      crumb: 'Google Translate in Firefox',
      updated: '2026-12-01',
      answer: `<p>Google doesn't publish its Translate extension for Firefox, and the add-ons named Google Translate on addons.mozilla.org come from other developers. For whole pages, Firefox has built-in translation that runs on your computer. If you want Google's own extension, Lavaduct converts it from the Chrome Web Store. In the converter's tests version 2.0.18 installed and its popup rendered, but nobody has watched it translate in Firefox yet.</p>`,
      sections: [
        {
          h: 'Firefox already translates pages',
          html: `<p>Since version 118, Firefox can translate a web page without any add-on. When a page is in a supported language, a translate icon appears in the address bar. The translation runs on your computer; the language model downloads the first time you use a language, and the page text doesn't go to a server. The language list is shorter than Google's, so check it covers yours.</p>`,
        },
        {
          h: 'Translator add-ons on addons.mozilla.org',
          html: `<p>Searching addons.mozilla.org for Google Translate on December 1, 2026 returned none from Google. The most used were <a href="https://addons.mozilla.org/firefox/addon/to-google-translate/">To Google Translate</a> by Juan Escobar, <a href="https://addons.mozilla.org/firefox/addon/simple-translate/">Simple Translate</a> by sienori, and Google Translator for Firefox by nobzol. These are independent projects. They work differently from Google's extension and from each other, so read each listing to see what it sends where.</p>`,
        },
        {
          h: 'Converting Google\'s extension with Lavaduct',
          html: `<ol>
<li>Open the Google Translate page in the Chrome Web Store, in Firefox.</li>
<li>Click Add to Firefox if you've switched the button on in Lavaduct's Settings. Otherwise copy the address and paste it into Lavaduct's window, then press Convert &amp; Install.</li>
<li>The extension's icon appears in Firefox's toolbar. Click it for the popup.</li>
</ol>
<p>The recording below is that conversion: the store link pasted, Convert &amp; Install, and the card reading Installed in Firefox.</p>`,
          media: { src: A + 'lavaduct-convert-poster.webp', video: A + 'lavaduct-convert.mp4', w: 1080, h: 1360, alt: 'Screen recording of Lavaduct: a Chrome Web Store link for Google Translate is pasted into the window, Convert and Install is pressed, and the card reads Installed in Firefox.' },
        },
        {
          h: 'What was tested, and what wasn\'t',
          html: `<p>The tests come from Lavaduct's open-source converter, loaded as a temporary add-on in release Firefox 160 on macOS. Google Translate 2.0.18 installed and stayed enabled, its real popup rendered, and its background ran without errors. One fix was needed first: its manifest gives the author as an object, which Firefox refuses, so the converter rewrites it.</p>
<p>The converter's <a href="${DOCS}tested-extensions/#how-to-read-a-status">Tested extensions</a> page rates it Loads, not Works. Loads means the extension installed and its interface rendered, but its main job, here translating text, sat outside what the run did. Treat it as likely to work and unproven.</p>`,
        },
        {
          h: 'Which one to use',
          html: `<p>For reading whole pages in a language Firefox supports, the built-in translation is free and keeps the text on your computer. Google's extension is the one to try if you want its popup for selected words, or a language Firefox doesn't cover. It's Google's code, so it sends text to Google as it does in Chrome. Lavaduct itself converts on your computer and has no analytics.</p>
<p>For other extensions that are Chrome-only, the <a href="${G}claude-in-chrome-on-firefox/">Claude in Chrome guide</a> is a similar case with much more tested.</p>`,
        },
      ],
      faq: [
        ['Is there an official Google Translate add-on for Firefox?', '<p>No. As of December 1, 2026, every Google Translate result on addons.mozilla.org is from another developer.</p>'],
        ['Can Firefox translate pages without an add-on?', '<p>Yes, since Firefox 118. Click the translate icon in the address bar on a page in a supported language. It runs on your computer.</p>'],
        ['Does the converted extension stay after Firefox restarts?', '<p>Yes. Lavaduct\'s agent loads it again a second or two after each start. On the free plan it\'s removed after 7 days; with a license it stays and updates weekly from the Chrome Web Store.</p>'],
      ],
      related: ['claude-in-chrome-on-firefox', 'import-chrome-extensions-to-firefox', 'install-chrome-extensions-in-firefox'],
    },

    // ───────────────────────────────────────────── G7 Claude in Chrome
    {
      slug: 'claude-in-chrome-on-firefox',
      title: 'Claude in Chrome on Firefox: what was tested',
      description: 'Anthropic offers Claude in Chrome for Chrome only. Lavaduct\'s converter ran it in Firefox: sidebar, sign-in, chat and browser tools. The gaps, listed plainly.',
      h1: 'Running Claude in Chrome on Firefox',
      crumb: 'Claude in Chrome on Firefox',
      updated: '2026-12-01',
      answer: `<p>Anthropic makes Claude in Chrome for Chrome and offers no Firefox version, so running it in Firefox is unofficial. Lavaduct's converter was built against this extension. In the converter's tests it opened in Firefox's sidebar, signed in, answered in chat and drove pages with its browser tools. Some features weren't tested, and the gaps are listed below.</p>`,
      sections: [
        {
          h: 'Official support',
          html: `<p>Anthropic's <a href="https://claude.com/claude-in-chrome">Claude in Chrome page</a> links only to the Chrome Web Store, and the extension is for paid Claude plans. There is no Firefox listing on addons.mozilla.org, and Anthropic won't help with problems in Firefox. If what you want is Claude using a browser for you rather than your own Firefox, Anthropic says Claude now has its own built-in browser with nothing to install.</p>`,
        },
        {
          h: 'Installing it with Lavaduct',
          html: `<ol>
<li>Open Claude's page in the Chrome Web Store and click Add to Firefox, or paste its link into Lavaduct.</li>
<li>Click the extension's toolbar button. Firefox has no side panel, so Claude opens in Firefox's sidebar instead.</li>
<li>Sign in with your Claude account.</li>
</ol>
<p>Firefox's sidebar works differently from Chrome's side panel. There's one per window, it opens only when you click something, and it starts closed. For Claude Code or Claude Desktop to reach the extension, Lavaduct sets up Firefox's native messaging connection when the app's Chrome connection on your computer allows the extension, so install Claude Desktop or Claude Code before converting.</p>`,
        },
        {
          h: 'What the tests covered',
          html: `<p>Version 1.0.106, converted from the Chrome Web Store and loaded into release Firefox 160 on macOS. Sign-in and chat were checked in an everyday Firefox with a real Claude account.</p>`,
          table: {
            head: ['What', 'Result'],
            rows: [
              ['Sidebar', 'Renders, starting at its sign-in screen'],
              ['Sign-in, real account', 'Signed in. An earlier build had Claude flag the browser as a bot; that went away once add-ons were loaded over Firefox\'s developer tools connection'],
              ['Chat', 'Claude answered in the sidebar'],
              ['Native messaging', 'Both of Anthropic\'s native hosts answered'],
              ['Browser tools', 'Driven by a stand-in for Claude Code: navigation, screenshots, clicks, typing, scrolling, reading pages, filling forms, running JavaScript, console and network reads, and GIF recording all worked'],
            ],
            note: `Full log on the converter's <a href="${DOCS}tested-extensions/#claude-in-chrome">Tested extensions</a> page.`,
          },
        },
        {
          h: 'What wasn\'t tested',
          html: `<ul>
<li>The <code>find</code> tool, which needs Claude's model and a signed-in session.</li>
<li>Voice. Only its setup ran.</li>
<li>Sharing a recorded GIF with claude.ai. Exporting it as a download worked.</li>
<li>The newer claude.ai panel in version 1.0.106, which needs a signed-in account and a feature flag on Anthropic's servers.</li>
<li>Driving Firefox from the real Claude Desktop or Claude Code. Only the stand-in did.</li>
</ul>`,
        },
        {
          h: 'Differences from Chrome you will notice',
          html: `<p>Firefox gives add-ons no DevTools protocol, so the browser tools run on an emulation built from the APIs Firefox does offer. A "Leave site?" warning never stops Claude's navigate tool, so unsaved input on a page is lost without a prompt. Clicks are synthetic, which means a popup window a click would open gets caught by Firefox's popup blocker. Pages Firefox protects from all add-ons, addons.mozilla.org among them, can't be controlled. And the converted add-on asks for access to every site.</p>`,
        },
        {
          h: 'How the tests relate to the app',
          html: `<p>These runs used the open-source converter that Lavaduct runs underneath, with the add-on loaded as a temporary add-on over Firefox's developer tools connection, on macOS. The Lavaduct app loads your kept add-ons through that same connection. The runs didn't go through the app's keep-after-restart path, or through Windows and Linux.</p>
<p><a href="${G}google-translate-extension-firefox/">Google Translate</a> is the other named extension with a guide here, and <a href="${G}install-chrome-extensions-in-firefox/">installing Chrome extensions in Firefox</a> covers the general case.</p>`,
        },
      ],
      faq: [
        ['Does Anthropic support Claude in Chrome on Firefox?', '<p>No. Anthropic offers it for Chrome. A converted copy in Firefox is unofficial, and Anthropic won\'t troubleshoot it.</p>'],
        ['Can Claude Code control Firefox through it?', '<p>Native messaging to Anthropic\'s hosts answered, and a stand-in for Claude Code drove the browser tools. The real Claude Code hasn\'t been tried against Firefox.</p>'],
        ['Does it stay signed in after Firefox restarts?', '<p>Usually. Firefox keeps the add-on\'s storage, and Lavaduct\'s agent loads the add-on again a second or two after each start.</p>'],
      ],
      related: ['google-translate-extension-firefox', 'install-chrome-extensions-in-firefox', 'keep-temporary-add-on-after-firefox-restart'],
    },
  ],

  vs: [
    // ───────────────────────────────────────────── V1 Foxified
    {
      slug: 'chrome-store-foxified',
      title: 'Chrome Store Foxified stopped working. What now?',
      description: 'Chrome Store Foxified has been broken on current Firefox since 2019. What it did, why it isn\'t foxified.org, and how Lavaduct compares as a replacement today.',
      h1: 'Chrome Store Foxified and what replaced it',
      crumb: 'Chrome Store Foxified',
      updated: '2026-12-01',
      answer: `<p>Chrome Store Foxified no longer works. Its GitHub README has said since May 20, 2019 that it "is not working with the latest versions of Firefox". It was a free add-on that converted Chrome Web Store extensions and installed them signed through your own Mozilla account, or as temporary add-ons. Lavaduct does that job on current release Firefox without a Mozilla account, and costs $19 after 2 free conversions.</p>`,
      sections: [
        {
          h: 'What Foxified did',
          html: `<p>Chrome Store Foxified, by Noitidart, was open source under the Mozilla Public License 2.0. It put an Add to Firefox button on Chrome Web Store pages. Clicking it downloaded the .crx, rewrote the manifest for Firefox, and installed the result in one of two ways: as a temporary add-on, or signed through addons.mozilla.org under your own account, after you accepted Mozilla's developer agreement the first time.</p>
<p>gHacks reports its author said in September 2018 that he'd stop working on it. The README's workaround runs Foxified in a portable copy of Firefox 56 from 2017 to get the signed file, then copies it into your current Firefox. That old Firefox hasn't had security fixes in years.</p>`,
        },
        {
          h: 'Not the same as foxified.org',
          html: `<p>The site foxified.org belongs to an unrelated product, Foxified Emulator. It's a Chrome extension that runs Firefox add-ons in Chrome, Edge, Opera and other Chromium browsers, which is the opposite direction. Search results mix the two up.</p>`,
        },
        {
          h: 'Feature by feature',
          html: `<p>Chrome Store Foxified as its README and gHacks describe it, against Lavaduct today.</p>`,
          table: {
            head: ['', 'Chrome Store Foxified', 'Lavaduct'],
            rows: [
              ['Works on current Firefox', 'No, per its README since 2019', 'Yes, Firefox 153 or later'],
              ['Add to Firefox on the store page', 'Yes', 'Yes, switched on in Settings'],
              ['Input', 'Store page or .crx', 'Store link, .crx, .zip or folder'],
              ['How the add-on stays', 'Signed by Mozilla under your account, or temporary until restart', 'Reloaded by Lavaduct\'s agent at each Firefox start'],
              ['Mozilla developer account', 'Needed for permanent installs', 'Not needed'],
              ['Chrome-only APIs', 'Manifest rewrite', 'Manifest rewrite plus a layer for side panels, offscreen pages, Google sign-in, page messaging and native apps'],
              ['What you install', 'A Firefox add-on', 'A desktop app for Windows, Linux or Mac, plus an optional store-button add-on'],
              ['Price', 'Free', 'Free for 2 conversions (removed after 7 days), then $19 once'],
              ['Source', 'Open source, MPL-2.0', 'Converter open source; app source published under PolyForm Shield'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://github.com/Noitidart/Chrome-Store-Foxified">Chrome Store Foxified\'s GitHub page</a> and <a href="https://www.ghacks.net/2016/05/23/install-google-chrome-extensions-firefox/">gHacks</a>.',
          },
        },
        {
          h: 'Where Foxified was the better pick',
          html: `<p>In its day, Foxified cost nothing and its code was open end to end. Its permanent installs were real signed add-ons, which Firefox treats like anything from addons.mozilla.org, with no helper running at startup and nothing to install outside the browser. Lavaduct is paid after two conversions and relies on an agent to reload add-ons each time Firefox opens.</p>
<p>None of that applies on a current Firefox, where Foxified doesn't run. If free and open source matter more than release Firefox, look at <a href="${V}crx-installer/">CRX Installer</a>. It even lists "Chrome store foxified" among its search tags, though it needs a Firefox build that accepts unsigned add-ons.</p>`,
        },
        {
          h: 'Moving on from Foxified',
          html: `<p>Add-ons Foxified signed under your Mozilla account years ago are ordinary signed add-ons, and they stay until you remove them or Mozilla disables them. They're also frozen at the version you converted. For anything new, paste the store link into Lavaduct or use its Add to Firefox button. Even if Foxified's signing route still ran, Mozilla's policies now ask for the source of any minified code from December 1, 2026, which most store extensions contain.</p>
<p>The <a href="${G}install-chrome-extensions-in-firefox/">main guide</a> covers the free routes first.</p>`,
          media: { src: A + 'lavaduct-step-add.webp', w: 1040, h: 320, alt: 'Lavaduct\'s orange Add to Firefox button on a Chrome Web Store page.' },
        },
      ],
      faq: [
        ['Does Chrome Store Foxified still work?', '<p>No. Its README has said since May 2019 that it doesn\'t work with current Firefox, and its author stopped working on it in 2018.</p>'],
        ['Is foxified.org the same thing?', '<p>No. foxified.org is Foxified Emulator, a Chrome extension that runs Firefox add-ons in Chromium browsers.</p>'],
        ['What is the closest free replacement?', `<p><a href="${V}crx-installer/">CRX Installer</a>, a free add-on for Firefox builds that accept unsigned add-ons, such as Nightly, Developer Edition, LibreWolf and Zen.</p>`],
      ],
      related: ['crx-installer', 'install-chrome-extensions-in-firefox', 'convert-crx-to-xpi'],
    },

    // ───────────────────────────────────────────── V2 CRX Installer
    {
      slug: 'crx-installer',
      title: 'CRX Installer vs Lavaduct for Chrome extensions',
      description: 'CRX Installer is free and suits Zen, Floorp, LibreWolf and Nightly. Lavaduct is paid and works in release Firefox unpatched. Which to use, fact by fact.',
      h1: 'CRX Installer vs Lavaduct',
      crumb: 'CRX Installer',
      updated: '2026-12-01',
      answer: `<p>Both put Chrome Web Store extensions into Firefox-based browsers. CRX Installer is a free, open-source add-on for builds that accept unsigned add-ons, such as Zen, Floorp, LibreWolf, Nightly and Developer Edition; regular Firefox needs a patch to its own program files first. Lavaduct is a paid desktop app that works in release Firefox as it ships. The browser you use mostly decides it.</p>`,
      sections: [
        {
          h: 'How each one works',
          html: `<p>CRX Installer, by FoxRefire, is a Firefox add-on. It downloads an extension from the Chrome Web Store, patches it, and installs it as an unsigned add-on, so it needs a browser that allows those. Its GitHub README recommends Floorp; its AMO listing recommends Zen. Everywhere else you set <code>xpinstall.signatures.required</code> to false. For regular Firefox, its <a href="https://github.com/FoxRefire/ChromeXPIPorter/blob/main/docs/RegularFirefox.html">guide</a> has you run a Python script against Firefox's <code>omni.ja</code> and clear the startup cache.</p>
<p>Lavaduct runs outside the browser. You give it a store link or file, or click its Add to Firefox button, and it converts the extension on your computer. Release Firefox won't keep an unsigned add-on, so Lavaduct's agent loads its add-ons again a second or two after each start.</p>`,
        },
        {
          h: 'Side by side',
          html: '',
          table: {
            head: ['', 'CRX Installer', 'Lavaduct'],
            rows: [
              ['Form', 'Firefox add-on (version 3.3)', 'Desktop app for Windows, Linux or Mac, with an agent'],
              ['Browsers it names', 'Zen, Floorp, Firefox Nightly, Developer Edition, LibreWolf', 'Firefox Release, Beta, Developer Edition, Nightly, ESR, Snap, Flatpak'],
              ['Release Firefox', 'After patching <code>omni.ja</code> with a Python script', 'Yes, unchanged'],
              ['Settings to change', 'Signature pref off, except in Floorp or Zen', 'None; Lavaduct writes a few <code>user.js</code> lines and removes them with the last add-on'],
              ['Install from the store page', 'Yes', 'Yes, Add to Firefox button'],
              ['Chrome API gaps', 'Offscreen polyfill', 'Side panel, offscreen, Google sign-in, page messaging, native apps, higher blocking-rule limit'],
              ['How add-ons stay', 'Installed unsigned, kept by browsers that allow it', 'Reloaded by the agent at each Firefox start'],
              ['Price', 'Free', 'Free for 2 conversions (removed after 7 days), then $19 once'],
              ['License', 'AGPL-3.0', 'Converter open source; app under PolyForm Shield'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://addons.mozilla.org/firefox/addon/crxinstaller/">CRX Installer\'s AMO listing</a> (2.9K users, 4.73 stars from 30 reviews) and <a href="https://github.com/FoxRefire/ChromeXPIPorter">its GitHub repository</a>.',
          },
        },
        {
          h: 'Where CRX Installer is the better pick',
          html: `<ul>
<li>You use Zen, LibreWolf or Floorp. CRX Installer is tested there; Lavaduct names only Firefox's own builds and hasn't been checked on forks.</li>
<li>You already run Nightly or Developer Edition with signature checks off. Then you don't need a separate app or an agent at all.</li>
<li>You want it free and open source, with everything happening inside the browser.</li>
</ul>`,
        },
        {
          h: 'Where Lavaduct fits',
          html: `<p>Lavaduct is for people who want to stay on release Firefox without touching its program files. The <code>omni.ja</code> patch changes Firefox's own code, needs write access to its install folder, and is undone whenever an update replaces that file. Lavaduct leaves the install alone.</p>
<p>It also covers more of what Chrome extensions expect. Side panels open in Firefox's sidebar, Google sign-in through <code>getAuthToken</code> gets a sign-in window, and ad blockers get a profile limit of 330,000 blocking rules instead of Firefox's 30,000. Its converter keeps a public list of <a href="${DOCS}tested-extensions/">tested extensions</a>, and when an extension can't work in Firefox, the conversion stops and says why.</p>`,
        },
      ],
      faq: [
        ['Does CRX Installer work on regular Firefox?', '<p>Only after patching Firefox\'s <code>omni.ja</code> with the script its documentation provides and clearing the startup cache. The pref alone does nothing in release Firefox.</p>'],
        ['Is CRX Installer the successor to Chrome Store Foxified?', `<p>Not officially; it's a separate project. It lists "Chrome store foxified" in its AMO search tags, and fills a similar role. See <a href="${V}chrome-store-foxified/">what happened to Foxified</a>.</p>`],
        ['Does Lavaduct support Zen or LibreWolf?', '<p>Lavaduct lists Firefox builds only. It hasn\'t been checked on forks, so CRX Installer is the safer choice there.</p>'],
      ],
      related: ['chrome-store-foxified', 'install-chrome-extensions-in-firefox', 'install-unsigned-add-on-in-firefox'],
    },
  ],
};
