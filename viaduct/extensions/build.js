#!/usr/bin/env node
// Generates the Viaduct SEO pages: one page per popular Chrome extension with
// no (or partial) Safari presence, the general guide to Chrome extensions in
// Safari, the hub index, and the topic guides under /viaduct/guides/.
// Edit EXTENSIONS, GUIDES or the templates below, then re-run:  node build.js
// Output: ./<slug>/index.html for each extension, ./<GENERAL.slug>/index.html
// (the general guide), ./index.html (hub), ../guides/<slug>/index.html for each
// topic guide, and the site's sitemap.xml, llms.txt and apps.json.

'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { createHash } = require('crypto');

const SITE = 'https://wodiom.com';
const ROOT = path.join(__dirname, '..', '..');
const STORE = (id) => `https://chromewebstore.google.com/detail/${id}`;

// Every per-extension fact has to be checkable against the extension's store
// listing or release page, Viaduct's own source (../viaduct-app) or its media
// kit's FACT-SHEET.md, never the CLI repo. Leave a field out rather than guess.
//
// desc     = what it is, a noun phrase that reads after "<name>, ".
// category = the hub section it's listed under; related guides prefer it.
// official = the developer's own Safari option: label and url for the link. The
//            label's "(…)" part says where it comes from; the hub's table
//            leaves it out. paid: it costs money and the Chrome version is
//            free. port: an official Safari port of the same extension. note:
//            what to say about choosing it. prompt: Viaduct's list of official
//            versions (SafariAlternatives.swift in viaduct-app) has this Chrome
//            id, so a store install first asks whether you'd rather get that.
// offStore = gone from the Chrome Web Store; the steps link the developer's own
//            package instead of the store listing.
// limit    = what the extension can't do once it runs in Safari: [why, what
//            happens instead]. The second half is the page's lede and goes in
//            the hub's table; without a limit the table says "no known limits".
// h1       = the honest headline when the extension's main job fails in Safari;
//            the title and the JSON-LD headline follow it.
// gone     = it used to work and doesn't any more: the page says why and where
//            else it runs, with no steps and no recording.
// faq      = a question about this extension, from the media kit; html instead
//            of a when the answer has a link.
// fix      = a Safari breakage Viaduct patches in this extension (media kit).
// shot     = a screenshot of it running in Safari, encoded from the media kit.
//            Either one gets the page a row of its own.
// ios      = what's known to differ for it in Safari on iPhone and iPad. The
//            page's iPhone row never says whether it was tried on one.
// summary  = the meta description, where the composed one would leave out the
//            fact that matters.
// The page's icon is viaduct/assets/icons/<slug>.webp (128px, from the
// extension's own package) when that file exists. An icon that is black on
// nothing disappears on these pages, so Tampermonkey's stands on a light plate.
const EXTENSIONS = [
  { slug: 'ublock-origin', name: 'uBlock Origin', id: 'cjpalhdlnbpafiamejdnhcphjbkeiagm',
    desc: 'the wide-spectrum content blocker', category: 'Privacy & ad blocking',
    official: { label: 'uBlock Origin Lite (Mac App Store)', url: 'https://apps.apple.com/us/app/ublock-origin-lite/id6745342698',
      note: "Made by uBlock Origin's developer, free, and it blocks requests for real." },
    offStore: { label: 'uBlock Origin releases on GitHub', url: 'https://github.com/gorhill/uBlock/releases' },
    limit: ["uBlock Origin blocks requests in a way Safari doesn't allow.",
      "Converted by Viaduct, it can hide ads on a page but can't stop them loading."],
    summary: "uBlock Origin Lite is its official Safari version. Converted by Viaduct, the full uBlock Origin can hide ads on a page but can't stop them loading." },
  { slug: 'tampermonkey', name: 'Tampermonkey', id: 'dhdgffkkebhmkfjojejmpbldmpobfkfo',
    desc: 'the most popular userscript manager', category: 'Userscripts',
    official: { label: 'Tampermonkey (Mac App Store)', url: 'https://apps.apple.com/us/app/tampermonkey/id6738342400', paid: true, prompt: true } },
  { slug: 'violentmonkey', name: 'Violentmonkey', id: 'jinjaccalgkegednnccohejagnlnfdag',
    desc: 'the open-source userscript manager', category: 'Userscripts' },
  { slug: 'metamask', name: 'MetaMask', id: 'nkbihfbeogaeaoehlefnkodbefgpgknn',
    desc: 'the Ethereum wallet that lives in your browser', category: 'Crypto' },
  { slug: 'return-youtube-dislike', name: 'Return YouTube Dislike', id: 'gebbhagfogifgggkldgodflihgfeippi',
    desc: 'the extension that restores dislike counts on YouTube', category: 'YouTube' },
  { slug: 'sponsorblock', name: 'SponsorBlock', id: 'mnjggcdmjocbbbhaepdhchncahnbgone',
    desc: 'the extension that auto-skips sponsor segments in YouTube videos', category: 'YouTube',
    official: { label: 'SponsorBlock for Safari (Mac App Store)', url: 'https://apps.apple.com/us/app/sponsorblock-for-safari/id1573461917', paid: true, prompt: true } },
  { slug: 'stylus', name: 'Stylus', id: 'clngdbkpkpeebahjckkjfobafhncgmne',
    desc: 'custom CSS themes for any website', category: 'Customization' },
  { slug: 'dark-reader', name: 'Dark Reader', id: 'eimadpbcbfnmbkopoojfekhnkhdbieeh',
    desc: 'dark mode for every website', category: 'Customization',
    official: { label: 'Dark Reader for Safari (Mac App Store)', url: 'https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180', paid: true, prompt: true },
    fix: "Safari reports an extension's ID differently from Chrome, so Dark Reader's popup buttons go dead: their messages never reach the background. Viaduct rewrites the ID, and the popup works.",
    shot: { src: '/viaduct/assets/viaduct-dark-reader-safari.webp', width: 1400, height: 1071,
      alt: "Dark Reader's popup open from Safari's toolbar, over its own page on the Chrome Web Store" },
    summary: 'Dark Reader has a paid official Safari version. Viaduct runs the free Chrome one instead and fixes the popup buttons Safari breaks.' },
  { slug: 'clearurls', name: 'ClearURLs', id: 'lckanjgmijmafbedllaakclkaicjfmnk',
    desc: 'the extension that strips tracking parameters from links', category: 'Privacy & ad blocking',
    offStore: { label: 'ClearURLs releases on GitHub', url: 'https://github.com/ClearURLs/Addon/releases' },
    limit: ["ClearURLs cleans most links by rewriting requests as they leave the browser, and Safari doesn't let extensions do that.",
      'Converted by Viaduct, it installs and opens, but most links go through uncleaned.'],
    h1: 'ClearURLs in Safari: it opens, but most links stay uncleaned' },
  { slug: 'decentraleyes', name: 'Decentraleyes', id: 'ldpochfccmkkmhdbclfhpagapcfdljkj',
    desc: 'local CDN emulation that blocks tracking requests', category: 'Privacy & ad blocking' },
  { slug: 'i-still-dont-care-about-cookies', name: "I still don't care about cookies", id: 'edibdbjcniadpccecjdfdjjppcpchdlm',
    desc: 'the extension that auto-dismisses cookie banners', category: 'Privacy & ad blocking' },
  { slug: 'video-speed-controller', name: 'Video Speed Controller', id: 'nffaoalbilbmmfgbnbgppjihopabppdk',
    desc: 'fine-grained speed control for any HTML5 video', category: 'Media' },
  { slug: 'augmented-steam', name: 'Augmented Steam', id: 'dnhpnfgdlenaccegplpojghhmaamnnfp',
    desc: 'price history and store upgrades for Steam', category: 'Gaming' },
  { slug: 'reddit-enhancement-suite', name: 'Reddit Enhancement Suite', id: 'kbmfpngjjgdllneeigpgjifpgocmfgmb',
    desc: 'the power-user toolkit for Reddit', category: 'Social' },
  { slug: 'refined-github', name: 'Refined GitHub', id: 'hlepfoohegkhhmjieoechaddaejaokhf',
    desc: 'dozens of quality-of-life improvements for GitHub', category: 'Developer tools',
    official: { label: 'Refined GitHub (Mac App Store)', url: 'https://apps.apple.com/us/app/refined-github/id1519867270', port: true } },
  { slug: 'zotero-connector', name: 'Zotero Connector', id: 'ekhagklcjbdpajgpjgmbionohlpdbjgc',
    desc: 'the extension that saves references into Zotero from your browser', category: 'Research',
    // Driven in Safari in the October 2026 round (Viaduct-CLI wiki,
    // Tested-Extensions and Safari-Quirks A11): it boots and downloads its
    // translators, but Safari refuses eval in the sandbox page they run in.
    official: { label: 'Zotero desktop app (zotero.org)', url: 'https://www.zotero.org/download/', prompt: true,
      note: "It comes with Zotero's own Safari connector, which does save from Safari. Use that one." },
    limit: ["Zotero reads each page with small scripts it downloads and runs inside the extension, and Safari doesn't let an extension run code that way.",
      "Converted by Viaduct, it installs and opens, but it can't recognize pages or save references."],
    h1: "Zotero Connector in Safari: use Zotero's own instead",
    summary: "Zotero's desktop app comes with its own Safari connector. The Chrome one installs in Safari, but it can't recognize pages or save references there." },
  { slug: 'ublacklist', name: 'uBlacklist', id: 'pncfbmialoiaghdehhbnbhkkgmjanfhe',
    desc: 'the extension that removes chosen sites from Google results', category: 'Search',
    official: { label: 'uBlacklist for Safari (Mac App Store)', url: 'https://apps.apple.com/us/app/ublacklist-for-safari/id1547912640', port: true } },
  { slug: 'web-archives', name: 'Web Archives', id: 'hkligngkgcpcolhcnkgccglchdafcnao',
    desc: 'one-click lookup of archived page versions (Wayback Machine and more)', category: 'Research',
    official: { label: 'Web Archives for Safari (Mac App Store)', url: 'https://apps.apple.com/us/app/web-archives-for-safari/id1603181853', paid: true } },
  { slug: 'user-agent-switcher', name: 'User-Agent Switcher and Manager', id: 'bhchdcejhohfmigjafbampogmaanbfkg',
    desc: "the extension that spoofs or rotates your browser's user agent", category: 'Developer tools' },
  { slug: 'xbrowsersync', name: 'xBrowserSync', id: 'lcbjdhceifofjlpecfpeimnnphbcjgnc',
    desc: 'encrypted bookmark sync across browsers', category: 'Sync',
    offStore: { label: 'xBrowserSync releases on GitHub', url: 'https://github.com/xbrowsersync/app/releases' },
    limit: ["xBrowserSync syncs through the browser's bookmarks API, which Safari doesn't give extensions.",
      "Converted by Viaduct, it installs and opens, but it can't read or change your Safari bookmarks."],
    h1: "xBrowserSync in Safari: it opens, but can't sync bookmarks" },
  { slug: 'vimium', name: 'Vimium', id: 'dbepggeogbaibhgnhhndojpepiihcmeb',
    desc: 'Vim-style keyboard shortcuts for browsing', category: 'Productivity',
    limit: ["Safari doesn't let extensions read your history or bookmarks.",
      "Converted by Viaduct, it can't search your Safari history or bookmarks from the Vomnibar."],
    ios: 'It runs on keyboard shortcuts, so on an iPhone or iPad it needs a hardware keyboard.' },
  { slug: 'enhancer-for-youtube', name: 'Enhancer for YouTube', id: 'ponfpcnoihfmfllpaingbgckeeldkhle',
    desc: 'the extension that adds player controls, shortcuts and themes to YouTube', category: 'YouTube' },
  { slug: 'onetab', name: 'OneTab', id: 'chphlpgkkbolifaimnlloiipkdnihall',
    desc: 'the extension that turns your open tabs into a list', category: 'Productivity',
    official: { label: 'OneTab (Mac App Store)', url: 'https://apps.apple.com/us/app/onetab/id1540160809', port: true, prompt: true } },
  // Session Buddy, Tab Session Manager, Web Scraper and Keepa, checked 2026-12-18.
  // No Safari version: none on the Mac App Store (itunes.apple.com/search), none
  // in SafariAlternatives.swift, and the developers' own pages list only other
  // browsers (sessionbuddy.com links the Chrome Web Store alone; the Tab Session
  // Manager README: Firefox, Chrome, Edge; webscraper.io: Chrome, Edge, Firefox;
  // keepa.com/support: Chrome, Firefox, Edge, and its 2020 Mac App Store app
  // id1533805339 is gone). Working in Safari: Viaduct-CLI wiki Tested-Extensions
  // (Session Buddy 4.1.2; Tab Session Manager 7.4.0, Web Scraper 1.111.13 and
  // Keepa 5.72 from the October 2026 round, fixes shipped in engine 1.17.0; the
  // app runs engine 3.x). The pinned-tab fix is Safari-Quirks C12 (d7f2f01).
  // Tab Session Manager's Drive sync signs in with identity.launchWebAuthFlow
  // (background.js in 7.4.0), which Limitations-and-FAQ 2 says can't complete.
  { slug: 'session-buddy', name: 'Session Buddy', id: 'edacconmaakjimmfgnblocblbcdcpbko',
    desc: 'the session manager that saves your open tabs as collections', category: 'Productivity',
    faq: { q: 'Where does it open?',
      a: 'Its toolbar button opens the manager in a tab, as in Chrome. The manager lists the tabs open in every Safari window, and saving a window adds it to your collections.' } },
  { slug: 'tab-session-manager', name: 'Tab Session Manager', id: 'iaiomicjabeggjcfkbimgmglanimpnae',
    desc: 'the extension that saves and restores your windows and tabs', category: 'Productivity',
    limit: ["Its Google Drive sync signs in with Chrome's sign-in API, and Google only completes that sign-in for the Chrome extension.",
      "Converted by Viaduct, it saves and restores your windows, but its Google Drive sync can't sign in."],
    fix: 'Safari lists a pinned tab in every open window, so Tab Session Manager saved one copy per window, and each restore would have pinned it again in all of them. Viaduct reports each tab once, in its own window.' },
  { slug: 'web-scraper', name: 'Web Scraper', id: 'jnhgnonknehpejjnehehllkliplmbmhn',
    desc: 'the point-and-click tool for pulling data out of web pages', category: 'Research',
    faq: { q: 'Does scraping work?',
      a: 'Yes. A sitemap run on the test site at webscraper.io stored 12 rows in about 8 seconds.' } },
  { slug: 'keepa', name: 'Keepa', id: 'neebplgakaahbhdphmkckjjcegoiijjo',
    desc: 'price history charts for Amazon', category: 'Shopping',
    faq: { q: 'Does the price chart show on Amazon?',
      a: 'Yes. The Keepa Box with its price history shows on Amazon product pages, and its options page works. Price tracking needs a Keepa account.' },
    summary: 'Keepa has no Safari extension. Converted by Viaduct, its price history chart shows on Amazon product pages in Safari.' },
  { slug: 'react-developer-tools', name: 'React Developer Tools', id: 'fmkadmapgofadopljbjfkapdkoienihi',
    desc: "the React team's inspector for components and renders", category: 'Developer tools',
    official: { label: 'React Developer Tools standalone app (npm)', url: 'https://github.com/facebook/react/tree/main/packages/react-devtools',
      note: "The React team's own way to debug React in Safari: run npx react-devtools and add its script tag to your page." },
    limit: ["React Developer Tools listens for an Elements panel event that Safari's Web Inspector doesn't have.",
      'Converted by Viaduct, it installs, but its Components and Profiler tabs are unlikely to load.'],
    ios: 'Safari on iPhone and iPad has no developer tools panels, so its tabs have nowhere to open there.' },
  { slug: 'vue-devtools', name: 'Vue.js devtools', id: 'nhdogjmejiglipccpnnnanhbledajbpd',
    desc: "Vue's own inspector for components and state", category: 'Developer tools',
    official: { label: 'Vue DevTools Vite plugin (npm)', url: 'https://devtools.vuejs.org/guide/vite-plugin',
      note: "Vue's own option that needs no browser extension: the devtools open inside your app's page." },
    faq: { q: 'Does it work with Vue 2?',
      a: "This version supports Vue 3 only. Vue's docs point Vue 2 projects to the older v6 extension." },
    ios: 'Safari on iPhone and iPad has no developer tools panels, so its panel has nowhere to open there.' },
  { slug: 'redux-devtools', name: 'Redux DevTools', id: 'lmhkpmbekcpmknklioeibfkpmmfibljd',
    desc: 'the debugger for Redux state changes', category: 'Developer tools',
    official: { label: 'Redux DevTools remote (npm)', url: 'https://github.com/reduxjs/redux-devtools/tree/main/packages/redux-devtools-remote',
      note: "Redux's own option for other browsers: your app sends its state to the Redux DevTools monitor." },
    ios: 'Safari on iPhone and iPad has no developer tools panels, so its panel has nowhere to open there.' },
  { slug: 'colorzilla', name: 'ColorZilla', id: 'bhlhnicpbhignbdhedgjhgdocnmhomnp',
    desc: 'the eyedropper and color picker for web pages', category: 'Developer tools' },
  { slug: 'google-translate', name: 'Google Translate', id: 'aapbdbdomjkkjkaonfhkkikfgjllcleb',
    desc: "Google's extension for translating the text you select", category: 'Language',
    faq: { q: "Doesn't Safari translate already?",
      a: "It does, with Apple's own translation, from the Translate button in the address bar. The extension gives you Google's translation of the text you select instead." } },
  { slug: 'claude-in-chrome', name: 'Claude in Chrome', id: 'fcoeoabgfenejglbffodgkkbkcdhcgfn',
    desc: "Anthropic's AI assistant that works right in your browser", category: 'AI assistants', gone: true,
    // Up to 1.0.94 it could still open a chat panel of its own; 1.0.102 always
    // loads claude.ai's (Viaduct-CLI wiki, Tested-Extensions and Safari-Quirks E11).
    limit: ["Its panel is now a page from claude.ai, and Safari doesn't share your claude.ai sign-in with a page inside an extension. Older versions had a chat panel of their own, and that one worked.",
      'Converted by Viaduct, it installs, but its panel never gets past “Sign\u00a0in\u00a0to\u00a0Claude”.'],
    h1: 'Claude in Chrome no longer works in Safari',
    faq: { q: 'Where can I use it instead?',
      html: 'In Chrome, or in Firefox through Lavaduct. In Lavaduct\'s tests it opened in Firefox\'s sidebar, signed in and answered. <a href="/lavaduct/guides/claude-in-chrome-on-firefox/">What was tested in Firefox</a>.' },
    summary: "Claude in Chrome no longer works in Safari: its panel is now a claude.ai page that can't sign in inside a Safari extension. It does run in Firefox." },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// desc as a list entry: "the extension that restores dislike counts" reads as
// "Restores dislike counts" beside the name.
const blurb = (x) => cap(x.desc.replace(/^the extension that /, '').replace(/^the /, ''));
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const longDate = (iso) => new Date(`${iso}T12:00:00Z`)
  .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// lastmod comes from the last commit that touched the page, not from mtime, so
// regenerating these files doesn't tell crawlers the content changed. The
// guides print the same date as "Updated" and as their JSON-LD dateModified, so
// after committing a guide, run this again and commit what it rewrites.
function lastmod(url) {
  let rel = url.slice(`${SITE}/`.length);
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], {
    cwd: ROOT,
    encoding: 'utf8',
  }).trim();
  // Uncommitted page: fall back to today rather than emitting an empty element.
  return date || new Date().toISOString().slice(0, 10);
}

// Categories in the order their first extension appears in EXTENSIONS.
function categories() {
  const groups = new Map();
  for (const x of EXTENSIONS) groups.set(x.category, [...(groups.get(x.category) || []), x]);
  return [...groups];
}

// Three other guides: up to two from x's category, then the next guides after x
// in EXTENSIONS, wrapping round. The cap of two leaves every list a slot for the
// guide after it, so no guide goes without a link from another.
function related(x) {
  const i = EXTENSIONS.indexOf(x);
  const after = [...EXTENSIONS.slice(i + 1), ...EXTENSIONS.slice(0, i)].filter((y) => !y.gone);
  const same = after.filter((y) => y.category === x.category).slice(0, 2);
  return [...same, ...after.filter((y) => !same.includes(y))].slice(0, 3);
}

const icon = (slug) => fs.existsSync(path.join(ROOT, 'viaduct', 'assets', 'icons', `${slug}.webp`))
  ? `/viaduct/assets/icons/${slug}.webp` : null;

// One extension in the hub's table, with its own icon. Each cell says what it
// holds, so a row still reads right once it stacks on a phone. The limit is the
// guide's own sentence without its "Converted by Viaduct" opening.
const compatRow = (x) => {
  const src = icon(x.slug);
  const official = x.official
    ? `<td><a href="${x.official.url}" rel="noopener">${esc(x.official.label.replace(/\s*\([^)]*\)$/, ''))}</a>${x.official.paid ? ', paid' : ''}</td>`
    : '<td class="no">No Safari version</td>';
  const limit = x.limit
    ? `<td>${esc(cap(x.limit[1].replace(/^Converted by Viaduct, it /, '')))}</td>`
    : '<td class="no">No known limits</td>';
  return `<tr><th scope="row"><a class="ext" href="/viaduct/extensions/${x.slug}/">${src ? `<img src="${src}" width="32" height="32" alt="" loading="lazy" decoding="async" />` : '<span class="ph"></span>'}<b>${esc(x.name)}</b></a></th>${official}${limit}</tr>`;
};

// "a, b and c"
const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

// Shared page chrome, built on the product page's own system (viaduct.css):
// the same 1152px column, the 4/8 ledger its Compatibility and Features
// sections use, the framed screenshots and the bare teal step numerals. Tokens
// are lifted from ../index.html (the Theme.swift palette).
const CSS = `
/* The pages only ship dark. The colours are the product page's
   (assets/viaduct.css): the icon's slate teal, --teal for words and marks and
   --teal-fill under a button's label. */
:root {
  color-scheme:dark;
  --canvas:#0B0F0E; --surface:#141A19; --elevated:#1C2423; --card:#232C2B;
  --ink:#ECF2F0; --body:#A9B6B3; --mute:#8A9894;
  --teal:#8DB5B1; --teal-press:#A9C9C5; --teal-fill:#5E8F8B; --on-teal:#0A1A1E;
  --cream:#F4F1E8; --on-cream:#0F2623;
  --hair:rgba(255,255,255,.075); --hair-soft:rgba(255,255,255,.045);
  --lip:inset 0 1px 0 rgba(255,255,255,.055);
  --ease:cubic-bezier(.16,1,.3,1);
}
* { box-sizing:border-box; }
html { scroll-padding-top:86px; }
body {
  margin:0; background:var(--canvas); color:var(--body);
  font-family:'Inter',-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',system-ui,sans-serif;
  font-size:16.5px; line-height:1.65; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; overflow-x:hidden;
}
::selection { background:var(--teal); color:var(--on-teal); }
/* Film grain over the whole page. Keeps the near-black from banding and takes
   the plastic off the flat fills. */
body::after {
  content:""; position:fixed; inset:0; z-index:9999; pointer-events:none; opacity:.035;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E");
}
h1,h2,h3 { color:var(--ink); margin:0; font-family:'Cabinet Grotesk',Inter,sans-serif; font-weight:800; letter-spacing:-.025em; line-height:1.08; text-wrap:balance; }
p { margin:0 0 16px; text-wrap:pretty; }
a { color:var(--teal); text-decoration:none; }
a:hover { text-decoration:underline; text-underline-offset:3px; }
/* A link inside a sentence is underlined, so it isn't told apart by colour alone. */
:is(.lede, .row__body p, .steps p, .ways td) a { text-decoration:underline; text-underline-offset:3px; text-decoration-thickness:1px; text-decoration-color:rgba(141,181,177,.55); }
:is(.lede, .row__body p, .steps p, .ways td) a:hover { text-decoration-color:var(--teal); }
strong { color:var(--ink); font-weight:600; }
code { font-family:'JetBrains Mono',ui-monospace,'SFMono-Regular',Menlo,monospace; color:var(--ink); font-size:.86em; padding:1px 5px; border-radius:5px; background:var(--elevated); }
.wrap { max-width:1152px; margin:0 auto; padding:0 24px; }
.btn-teal, .btn-ghost, .btn-dark, .btn-cream {
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  font-size:15px; padding:11px 22px; text-decoration:none; border-radius:999px;
}
.btn-sm { font-size:13.5px; padding:7px 14px; }
.btn-lg { font-size:16px; font-weight:600; padding:13px 26px; }
:is(.btn-teal, .btn-ghost, .btn-dark, .btn-cream):hover { text-decoration:none; }
.btn-teal { background:var(--teal-fill); color:var(--on-teal); font-weight:600; box-shadow:inset 0 1px 0 rgba(255,255,255,.18); transition:transform .22s var(--ease), background .2s; }
.btn-teal:hover { background:#6D9F9B; transform:translateY(-1px); }
.btn-dark, .btn-cream { transition:transform .22s var(--ease), background .2s; }
.btn-dark { background:#0F2623; color:var(--cream); }
.btn-cream { background:var(--cream); color:var(--on-cream); }
@media (hover:hover) {
  .btn-dark:hover { background:#17342F; transform:translateY(-1px); }
  .btn-cream:hover { background:#fff; transform:translateY(-1px); }
}
.btn-ghost { background:rgba(255,255,255,.05); color:var(--ink); border:1px solid rgba(255,255,255,.12); box-shadow:var(--lip); -webkit-backdrop-filter:blur(12px); backdrop-filter:blur(12px); transition:transform .22s var(--ease), border-color .2s, background .2s; }
.btn-ghost:hover { background:rgba(255,255,255,.09); border-color:rgba(255,255,255,.2); transform:translateY(-1px); }

/* Page head: the product page's panel, cut for a guide. The jigsaw piece
   carries the words, the icon of what the page is about sits in its notch, and
   that thing itself lies behind. Laid out in --u, a unit of a 1440px window,
   like the product page's hero. The piece runs off the panel's foot, so the
   panel can be as tall as the words need. Phones get a tall cut of it, in
   units of a 390px screen, with the notch above the headline. */
.top {
  --u:clamp(.72px, 100vw / 1440, 1.3px);
  position:relative; margin:10px; border-radius:22px; overflow:clip;
  background:radial-gradient(62% 70% at 74% 20%, #235049 0%, rgba(35,80,73,0) 100%), linear-gradient(180deg, #14322E 0%, #0D1F1D 58%, #091412 100%);
}
.top__piece { position:absolute; left:0; top:0; width:calc(900 * var(--u)); height:calc(1400 * var(--u)); max-width:none; overflow:visible; filter:drop-shadow(calc(12 * var(--u)) calc(14 * var(--u)) calc(26 * var(--u)) rgba(3,14,12,.5)); }
.top__art { position:absolute; left:calc(822 * var(--u)); top:calc(126 * var(--u)); width:calc(960 * var(--u)); height:auto; border-radius:calc(11 * var(--u)); opacity:.5; box-shadow:0 0 0 1px rgba(255,255,255,.12); }
.top__art--tall { width:calc(520 * var(--u)); left:calc(900 * var(--u)); }
.top__piece--tall { display:none; }
.top__seat { position:absolute; left:calc(702 * var(--u)); top:calc(278 * var(--u)); width:calc(128 * var(--u)); height:calc(128 * var(--u)); display:grid; place-items:center; border-radius:27%; background:linear-gradient(180deg, #1E2725, #0D1312); box-shadow:inset 0 0 0 1px rgba(255,255,255,.12), 0 calc(8 * var(--u)) calc(18 * var(--u)) rgba(2,10,9,.5); }
.top__seat img { display:block; width:66%; height:auto; border-radius:18%; }
.top__seat--app { background:none; box-shadow:none; }
.top__seat--app img { width:100%; border-radius:0; filter:drop-shadow(0 calc(8 * var(--u)) calc(14 * var(--u)) rgba(2,10,9,.5)); }
.top__copy { position:relative; margin-left:calc(96 * var(--u)); width:calc(664 * var(--u)); padding:calc(214 * var(--u)) 0 calc(58 * var(--u)); }
.crumb { font-size:14px; color:#F0F6F3; margin:0 0 calc(22 * var(--u)); }
.crumb a { color:inherit; }
.crumb a:hover { color:var(--cream); }
.top h1 { font-size:max(2.1rem, calc(70 * var(--u))); line-height:1; letter-spacing:-.032em; color:var(--cream); margin-bottom:calc(22 * var(--u)); }
.top--long h1 { font-size:max(2rem, calc(54 * var(--u))); line-height:1.03; }
.lede { font-size:max(17px, calc(19 * var(--u))); line-height:1.55; color:#E4EFEB; margin:0; }
.lede a { color:var(--cream); text-decoration-color:rgba(244,241,232,.6); }
.top__actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:calc(30 * var(--u)); }
@media (prefers-reduced-motion:no-preference) {
  .top__piece, .top__copy { animation:fit-piece .9s var(--ease) both, fit-give .5s var(--ease) .7s; }
  .top__art { animation:fit-art .9s var(--ease) both; }
  .top__seat { animation:fit-seat .78s linear both; }
  @keyframes fit-piece { from { transform:translateX(calc(-44 * var(--u))); } }
  @keyframes fit-art { from { transform:translateX(calc(54 * var(--u))); } }
  @keyframes fit-seat {
    0%, 56% { transform:translateX(calc(var(--push, 82) * var(--u))); animation-timing-function:cubic-bezier(.55,0,.35,1); }
    91% { transform:translateX(calc(-4 * var(--u))); animation-timing-function:ease-out; }
    100% { transform:none; }
  }
  @keyframes fit-give { 22% { translate:calc(-5 * var(--u)) 0; } }
}
/* The bar sits inside the panel until the page moves. */
.nav { transform:translateY(10px); transition:transform .5s var(--ease); }
.nav.scrolled { transform:none; }
@media (max-width:1100px) { .top { --u:calc(100vw / 1040); } }
@media (max-width:600px) {
  .top { --u:calc(100vw / 390); --push:34; margin:6px; border-radius:18px; }
  .top__piece, .top__art { display:none; }
  .top__piece--tall { display:block; width:calc(378 * var(--u)); }
  .top__seat { left:calc(290 * var(--u)); top:calc(154 * var(--u)); width:calc(84 * var(--u)); height:calc(84 * var(--u)); }
  .top__copy { width:auto; margin:0; padding:calc(130 * var(--u)) calc(54 * var(--u)) 30px calc(22 * var(--u)); }
  .crumb { width:calc(246 * var(--u)); min-height:calc(112 * var(--u)); margin-bottom:calc(14 * var(--u)); }
  .top h1 { font-size:clamp(2.1rem, 10.2vw, 2.9rem); margin-bottom:16px; }
  .top--long h1 { font-size:clamp(1.85rem, 8.6vw, 2.35rem); }
  .top__actions { margin:24px calc(-14 * var(--u)) 0 0; gap:10px; }
  .top__actions .btn-lg { padding-inline:20px; }
}
@media (max-width:350px) { .top__actions .btn-lg { padding-inline:18px; } }

/* The ledger: each section is a row, its heading held in the left column while
   the body scrolls past on the right. */
.row { display:grid; grid-template-columns:minmax(0,4fr) minmax(0,8fr); gap:24px clamp(40px,5vw,72px); padding:clamp(40px,5vw,64px) 0; }
.row > h2 { position:sticky; top:112px; align-self:start; font-size:clamp(1.55rem,2.5vw,2rem); max-width:13ch; }
.row__body { min-width:0; }
.row__body > :last-child { margin-bottom:0; }
.row__body p { max-width:62ch; }

/* Steps: bare numerals in the accent, space between. In the
   demonstration the numbers of the steps the recording shows are buttons. */
.steps { list-style:none; padding:0; margin:0; display:grid; gap:24px; }
.steps li { display:grid; grid-template-columns:44px minmax(0,1fr); gap:0 16px; }
.steps p { margin:0; padding-top:6px; }
.step__n { display:block; width:44px; height:44px; margin:0; padding:0; border:0; background:none; text-align:left; font:800 32px/44px 'Cabinet Grotesk',Inter,sans-serif; color:var(--teal); }
button.step__n { cursor:pointer; border-radius:8px; }
button.step__n:hover { color:var(--teal-press); }
button.step__n:focus-visible { outline:2px solid var(--teal); outline-offset:2px; }

/* The demonstration: the steps on the lead side, the recording framed on the
   trail side, capped by the stage height so the whole window stays on screen
   while the act holds. While it tracks, the step the footage is on is lit
   and the rest fall back to the muted ink. */
.demo { --ar:16 / 9; }
.demo__stage {
  display:grid; grid-template-columns:minmax(0,4fr) minmax(0,8fr); grid-template-rows:1fr auto auto 1fr;
  grid-template-areas:". f" "h f" "s f" ". f"; gap:0 clamp(32px,4vw,64px); align-items:center;
  max-width:1152px; margin:0 auto; padding:96px 24px 40px;
}
.demo__stage > h2 { grid-area:h; font-size:clamp(1.55rem,2.5vw,2rem); margin-bottom:20px; }
.demo__stage > .steps { grid-area:s; align-self:start; }
.demo__frame { grid-area:f; justify-self:end; margin:0; width:min(100%, (100svh - 230px) * (var(--ar)) + 14px); }
.demo__slot { position:relative; aspect-ratio:var(--ar); border-radius:11px; overflow:hidden; background:var(--elevated); }
.demo__slot > img, .demo__slot > video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
/* The still stays behind the clip, for a Mac too busy to decode it. */
.demo__slot > .sc-stage__poster { opacity:1; }
.demo--plain .demo__slot > img { display:none; }
.demo__frame figcaption { padding:10px 6px 4px; font-size:13.5px; color:var(--mute); }
.demo--plain .demo__stage { padding-top:64px; padding-bottom:64px; }
.demo.is-tracking .steps li { color:var(--mute); transition:color .3s var(--ease); }
.demo.is-tracking .steps li strong { color:var(--mute); transition:color .3s var(--ease); }
.demo.is-tracking .steps li .step__n { color:var(--mute); transition:color .3s var(--ease); }
.demo.is-tracking .steps li.is-on, .demo.is-tracking .steps li.is-on strong { color:var(--ink); }
.demo.is-tracking .steps li.is-on .step__n { color:var(--teal); }
/* A guide with no recording shows a still in the same frame, beside the same
   steps. Nothing pins it, so it sits in the flow like a ledger row. */
.demo--still .demo__stage { padding-top:64px; padding-bottom:64px; }

/* Screenshots sit in the product page's frame: a lipped surface, 6px of it
   showing round the image. */
.frame { margin:24px 0 0; padding:6px; background:var(--surface); border:1px solid var(--hair); border-radius:16px; box-shadow:var(--lip), 0 24px 60px -30px rgba(0,0,0,.7); }
.frame img { display:block; width:100%; height:auto; border-radius:11px; }

/* Other guides, as icon tiles. */
.more { padding:40px 0; margin:0; }
.more h2 { margin:0 0 16px; font-size:15px; font-weight:500; color:var(--mute); letter-spacing:0; }
.more ul { list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:12px; }
.more a { display:flex; align-items:center; gap:14px; height:100%; padding:14px 16px; background:var(--surface); border:1px solid var(--hair); border-radius:14px; box-shadow:var(--lip); color:var(--ink); font-weight:500; line-height:1.3; transition:border-color .2s var(--ease), transform .2s var(--ease); }
.more a:hover { border-color:var(--teal); text-decoration:none; transform:translateY(-2px); }
.more img { flex:none; width:40px; height:40px; border-radius:9px; }
@media (prefers-reduced-motion: reduce) { .more a:hover { transform:none; } }

/* Questions: one rounded panel of rows, the open one lifted, like the
   product page's (assets/faq.css). The padding sits on the summary, so the
   whole row takes the tap. */
.qs { padding:6px; background:var(--surface); border-radius:22px; }
.qs details { border-radius:16px; }
.qs details[open] { background:var(--elevated); }
.qs summary { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 18px; border-radius:16px; cursor:pointer; font-weight:600; line-height:1.4; color:var(--ink); list-style:none; }
.qs summary::-webkit-details-marker { display:none; }
.qs p { margin:0; padding:0 18px 18px; max-width:66ch; }
@media (hover:hover) { .qs details:not([open]) summary:hover { background:rgba(255,255,255,.025); } }
.chev { width:20px; height:20px; flex:none; fill:none; stroke:var(--mute); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; transition:transform .3s var(--ease); }
details[open] .chev { transform:rotate(180deg); }

/* Other guides, by name only. */
.names { list-style:none; margin:0; padding:0; columns:2 220px; column-gap:32px; }
.names li { break-inside:avoid; }
.names a { display:block; padding:8px 0; color:var(--ink); }
.names a:hover { color:var(--teal); text-decoration:none; }

.meta { padding:24px 0 0; margin-top:8px; font-size:13px; line-height:1.6; color:var(--mute); }
.meta p { max-width:70ch; margin:0 0 8px; }
footer { border-top:1px solid var(--hair); margin-top:72px; padding:32px 0 48px; font-size:13px; color:var(--mute); }

/* Read aloud, not shown. */
.sr { position:absolute; width:1px; height:1px; margin:-1px; padding:0; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; border:0; }

/* Side-by-side tables (the general guide's three ways, the developer guide's
   comparison): every other row sits on the surface, which keeps the columns
   readable without rules. Phones drop the header row and label each cell. */
.ways { width:100%; border-collapse:separate; border-spacing:0; table-layout:fixed; font-size:15px; line-height:1.55; }
.ways th, .ways td { text-align:left; vertical-align:baseline; padding:15px 16px; }
.ways thead th { padding-block:0 12px; font-size:13.5px; font-weight:400; color:var(--mute); }
.ways tbody th { font-weight:600; color:var(--ink); }
.ways tbody tr:nth-child(odd) > * { background:var(--surface); }
.ways tbody tr > :first-child { border-radius:14px 0 0 14px; }
.ways tbody tr > :last-child { border-radius:0 14px 14px 0; }
.ways td::before { content:attr(data-label); display:none; }

/* The hub's tables: extension, its official Safari version, its limits. */
.compat { width:100%; border-collapse:separate; border-spacing:0; table-layout:fixed; font-size:15px; line-height:1.5; }
.compat .c-ext { width:36%; }
.compat .c-off { width:30%; }
.compat thead th { padding:0; border:0; }
.compat tbody th, .compat td { text-align:left; font-weight:400; vertical-align:middle; padding:12px 16px 12px 0; transition:background-color .2s; }
.compat tbody th { padding-left:14px; border-radius:14px 0 0 14px; }
.compat td:last-child { border-radius:0 14px 14px 0; }
@media (hover:hover) and (min-width:641px) { .compat tbody tr:hover > * { background:var(--surface); } }
/* The rows start 14px in so their hover shape has room; pull the table back
   so the icons stay on the column's edge. */
@media (min-width:641px) { .compat { width:calc(100% + 28px); margin-inline:-14px; } }
.compat .ext { display:flex; align-items:center; gap:14px; color:var(--ink); }
.compat .ext img, .compat .ph { width:32px; height:32px; flex:none; }
.compat .ext b { font-weight:600; transition:color .2s; }
.compat .ext:hover { text-decoration:none; }
.compat .ext:hover b { color:var(--teal); }
.compat .no { color:var(--mute); }

pre { margin:20px 0; padding:16px 18px; background:var(--surface); border:1px solid var(--hair); border-radius:12px; box-shadow:var(--lip); white-space:pre-wrap; overflow-x:auto; }
pre code { padding:0; background:none; font-size:13.5px; color:var(--teal); }
/* Broken after one of its hyphens, the tool's name reads as two words. */
pre .nw { white-space:nowrap; }

a:focus-visible, button:focus-visible, summary:focus-visible { outline:2px solid var(--teal); outline-offset:3px; border-radius:6px; }

@media (max-width:860px) {
  .row { grid-template-columns:1fr; padding:36px 0; }
  .row > h2 { position:static; max-width:none; }
}
@media (max-width:640px) {
  .demo__stage { grid-template-columns:1fr; grid-template-rows:none; grid-template-areas:"h" "f" "s"; padding-left:0; padding-right:0; }
  .demo__frame { justify-self:stretch; width:auto; margin-bottom:24px; }
  .demo--still .demo__frame { max-width:360px; }
  .ways thead { display:none; }
  .ways, .ways tbody, .ways tr, .ways tbody th, .ways td { display:block; width:auto; }
  .ways tbody tr { padding:18px; border-radius:16px; }
  .ways tbody tr:nth-child(odd) { background:var(--surface); }
  .ways tbody tr:nth-child(odd) > * { background:none; }
  .ways tbody th, .ways td { padding:0; }
  .ways td { margin-top:10px; }
  .ways td::before { display:block; font-size:13.5px; color:var(--mute); }
  .compat thead { display:none; }
  .compat, .compat tbody, .compat tr, .compat tbody th, .compat td { display:block; width:auto; }
  .compat tbody tr { padding:12px 0; }
  .compat tbody th, .compat td { padding:0; }
  .compat td { margin:6px 0 0 46px; }
}
/* One-line links in tables and lists; widen what catches a tap. */
@media (pointer:coarse) {
  .compat td a, .names a { position:relative; }
  .compat td a::after { content:""; position:absolute; inset:-13px -6px; }
  .names a { padding:11px 0; }
}
@media (prefers-reduced-motion: reduce) { .btn-teal, .btn-ghost, .btn-dark, .btn-cream, .chev, .compat .ext b { transition:none; } }
`;

// A ledger row: the heading on the left, everything else on the right.
const ledger = (h2, body, id) => {
  const hid = `${id || slugify(h2.replace(/<[^>]+>/g, ''))}-h`;
  return `
<section class="row"${id ? ` id="${id}"` : ''} aria-labelledby="${hid}">
  <h2 id="${hid}">${h2}</h2>
  <div class="row__body">
${body}
  </div>
</section>`;
};

const DMG = 'https://github.com/Wodiom/viaduct-app/releases/latest/download/Viaduct.dmg';

// The head every page opens with: crumb, headline, one sentence and the next
// step, on the jigsaw piece. The demonstration comes straight after it.
// seat   = the icon in the notch; Viaduct's own when there is none.
// art    = what lies behind the piece, [src, width, height].
// action = what goes under the sentence instead of the two buttons.
const pageTop = ({ crumbs, h1, lede, seat, art, action }) => `
<div class="top${h1.replace(/<br>/, '').length > 42 ? ' top--long' : ''}">${art ? `
  <img class="top__art${art[2] > art[1] ? ' top__art--tall' : ''}" src="${art[0]}" width="${art[1]}" height="${art[2]}" alt="" decoding="async" />` : ''}
  <svg class="top__piece" viewBox="0 0 900 1400" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="piece-face" gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="640" y2="760">
        <stop offset="0" stop-color="#6BA59D"/><stop offset=".08" stop-color="#548A82"/><stop offset=".17" stop-color="#42756D"/><stop offset=".45" stop-color="#396861"/><stop offset=".75" stop-color="#315B55"/><stop offset="1" stop-color="#2A504B"/>
      </linearGradient>
      <linearGradient id="piece-edge" gradientUnits="userSpaceOnUse" x1="100" y1="60" x2="860" y2="640">
        <stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/>
      </linearGradient>
    </defs>
    <path d="M-80,1400L-80,168L210.4,168A10.1,10.1 0 0 0 219.7,153.9A46,46 0 1 1 304.3,153.9A10.1,10.1 0 0 0 313.6,168L856,168A16,16 0 0 1 872,184L872,257.6A12.4,12.4 0 0 1 859.6,270L824.9,270A34.9,34.9 0 0 0 790,304.9L790,379.1A34.9,34.9 0 0 0 824.9,414L859.6,414A12.4,12.4 0 0 1 872,426.4L872,1400" fill="url(#piece-face)" stroke="url(#piece-edge)" stroke-width="1.6"/>
  </svg>
  <svg class="top__piece top__piece--tall" viewBox="0 0 378 1400" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="piece-face-t" gradientUnits="userSpaceOnUse" x1="20" y1="60" x2="300" y2="640">
        <stop offset="0" stop-color="#6BA59D"/><stop offset=".045" stop-color="#548A82"/><stop offset=".09" stop-color="#42756D"/><stop offset=".45" stop-color="#396861"/><stop offset=".75" stop-color="#315B55"/><stop offset="1" stop-color="#2A504B"/>
      </linearGradient>
      <linearGradient id="piece-edge-t" gradientUnits="userSpaceOnUse" x1="40" y1="60" x2="340" y2="560">
        <stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/>
      </linearGradient>
    </defs>
    <path d="M-80,1400L-80,108L62.8,108A5.7,5.7 0 0 0 68.1,100A26,26 0 1 1 115.9,100A5.7,5.7 0 0 0 121.2,108L326,108A12,12 0 0 1 338,120L338,139.9A8.1,8.1 0 0 1 329.9,148L306.9,148A22.9,22.9 0 0 0 284,170.9L284,221.1A22.9,22.9 0 0 0 306.9,244L329.9,244A8.1,8.1 0 0 1 338,252.1L338,1400" fill="url(#piece-face-t)" stroke="url(#piece-edge-t)" stroke-width="1"/>
  </svg>
  <div class="top__copy">
    <nav class="crumb" aria-label="Breadcrumb">${crumbs}</nav>
    <span class="top__seat${seat ? '' : ' top__seat--app'}"><img src="${seat || '/viaduct/assets/viaduct-icon-dark-512.webp'}" width="128" height="128" alt="" /></span>
    <h1>${h1}</h1>
    <p class="lede">${lede}</p>
    ${action || `<div class="top__actions">
      <a href="${DMG}" class="btn-dark btn-lg">Download free</a>
      <a href="/viaduct/#pricing" class="btn-cream btn-lg">Buy for $19</a>
    </div>`}
  </div>
</div>`;

// A recording's first frame, as the picture behind the piece.
const still = (v) => [`/viaduct/assets/${v.file}-poster.webp`, v.w, v.h];

const frame = (src, width, height, alt, lazy = true) =>
  `<figure class="frame"><img src="/viaduct/assets/${src}" width="${width}" height="${height}" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async" /></figure>`;

const faqRow = (faqs) => ledger('Questions', `    <div class="qs">
${faqs.map(([q, a]) => `    <details><summary>${esc(q)}${CHEV}</summary>
      <p>${a}</p></details>`).join('\n')}
    </div>`);

const namesRow = (h2, links) => ledger(h2, `    <ul class="names">
      ${links.map(([name, href]) => `<li><a href="${href}">${esc(name)}</a></li>`).join('\n      ')}
    </ul>`);

// Other guides, as a row of tiles: the extension's own icon when the link is
// an extension guide, Viaduct's icon for the general guides.
const moreLine = (links) => `
<nav class="more" aria-label="More guides">
  <h2>More guides</h2>
  <ul>
    ${links.map(([name, href]) => {
    const m = href.match(/^\/viaduct\/extensions\/([^/]+)\/$/);
    const src = (m && icon(m[1])) || '/viaduct/assets/viaduct-icon-dark-160.webp';
    return `<li><a href="${href}"><img src="${src}" width="40" height="40" alt="" loading="lazy" decoding="async" /><span>${esc(m ? name : cap(name))}</span></a></li>`;
  }).join('\n    ')}
  </ul>
</nav>`;

// A side-by-side table: each row's name, then one cell per column. Cells are
// HTML; on phones each one is labelled with its column.
const waysTable = (cls, corner, cols, rows) => `    <table class="ways ${cls}">
      <thead><tr><th scope="col"><span class="sr">${corner}</span></th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name, ...cells]) => `
        <tr><th scope="row">${name}</th>${cells.map((c, i) => `<td data-label="${esc(cols[i])}">${c}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>`;
const VS_CSS = '.ways.vs thead th { width:37%; } .ways.vs thead th:first-child { width:26%; }';

// The real recordings a demonstration can play, all from the media kit: the
// Dark Reader install from the Chrome Web Store, the drop-and-convert of its
// .crx, and TWP converting (its long build compressed). Each has a scrub
// master, a -phone cut, and -poster first frames (DESIGN.md, Assets).
// `at`: the second in each recording where a step begins, read off its frames.
// `phone`: the size of the -phone cut, cropped in on the action so it reads at
// phone width; phones play it rather than scrub it.
// `watch`: its page under /viaduct/videos/ (assets/guides/data/viaduct.mjs),
// linked under the recording.
const VIDEOS = {
  store: { file: 'viaduct-install', watch: 'install-chrome-extension-in-safari', w: 1440, h: 810, phone: [960, 720], at: { open: 0, click: 6.2, on: 13.0 },
    label: "Screen recording in Safari: Add to Safari is clicked on the Dark Reader listing in the Chrome Web Store, Viaduct builds and signs it, the button becomes Remove from Safari, and Dark Reader's popup opens from the toolbar." },
  drop: { file: 'viaduct-drop', watch: 'install-crx-in-safari', w: 1260, h: 940, phone: [640, 720], at: { drop: 2.5, convert: 5.2, on: 10.2 },
    label: "Screen recording of Viaduct: Dark Reader's .crx is dropped on the window, Convert & Install is clicked, and Viaduct builds, signs and installs it." },
  batch: { file: 'viaduct-batch', w: 1388, h: 1016, phone: [686, 720], at: { convert: 0, on: 6.8 },
    label: 'Screen recording of Viaduct converting TWP - Translate Web Pages: it builds and signs the extension, then shows Installed in Safari.' },
};

// Each extension's own install (viaduct/assets/install/<slug>.mp4, -phone.mp4
// and their posters; DESIGN.md, Assets). Store extensions were recorded by
// clicking Add to Safari on their listing, off-store ones by dropping the
// developer's .zip on Viaduct. recordings.json holds where each step lands in
// each cut. An extension without one plays the Dark Reader install.
const RECORDINGS = JSON.parse(fs.readFileSync(path.join(__dirname, 'recordings.json'), 'utf8'));
const ownRecording = (x) => {
  const r = RECORDINGS[x.slug];
  if (!r) return null;
  // travel: these start and end on still frames, so the clip can sit on them
  // while the stage slides in and out, and every step's moment lands inside
  // the pin.
  if (x.offStore) return { file: `install/${x.slug}`, w: 1260, h: 940, phone: [690, 720], travel: true, at: { drop: r.drop, on: r.on },
    label: `Screen recording of Viaduct: ${x.name}'s .zip is dropped on the window, Convert & Install is clicked, and Viaduct builds, signs and installs it.` };
  return { file: `install/${x.slug}`, w: 1440, h: 810, phone: [960, 540], travel: true, at: { open: 0, click: r.click, on: r.on },
    label: `Screen recording in Safari: Add to Safari is clicked on the ${x.name} listing in the Chrome Web Store, and Viaduct builds, signs and installs it.` };
};

// steps: [html, t] pairs. t is the second in the recording where that step
// starts; a step the recording doesn't show (setup) has none.
const stepsList = (steps) => `<ol class="steps">${steps.map(([html, t], i) => `
      <li${t == null ? '' : ` data-t="${t}"`}>${t == null
    ? `<span class="step__n" aria-hidden="true">${i + 1}</span>`
    : `<button type="button" class="step__n" aria-label="Show step ${i + 1} in the recording">${i + 1}</button>`}<p>${html}</p></li>`).join('')}
    </ol>`;

// The page's peak: the steps beside the recording, scrubbed by the wheel on
// desktop (viaduct/assets/guide.js plays it on phones). `note` says what the
// recording shows when it isn't the page's own extension. No dwell: a dwell
// slows the clip while the stage is pinned, which is where every step's moment
// has to land for the steps to track it and for a step's button to reach it.
// `kind` is a VIDEOS key or a recording of the same shape.
const demoAct = (heading, kind, steps, note) => {
  const v = typeof kind === 'string' ? VIDEOS[kind] : kind;
  const caption = [note, v.watch && `<a href="/viaduct/videos/${v.watch}/">Watch the video</a>`].filter(Boolean).join(' ');
  return `
<section class="demo" data-demo data-sc-act="scrub" data-sc-span="2.4"${v.travel ? ' data-sc-clip-map="travel"' : ''} data-phone-ar="${v.phone[0]} / ${v.phone[1]}" aria-labelledby="demo-h" style="--ar:${v.w} / ${v.h}">
  <div class="demo__stage" data-sc-stage>
    <h2 id="demo-h">${heading}</h2>
    ${stepsList(steps)}
    <figure class="frame demo__frame"><div class="demo__slot">
      <img class="sc-stage__poster" src="/viaduct/assets/${v.file}-poster.webp" width="${v.w}" height="${v.h}" alt="" />
      <video data-sc-scrub data-sc-src="/viaduct/assets/${v.file}.mp4" data-sc-src-mobile="/viaduct/assets/${v.file}-phone.mp4" data-phone-poster="/viaduct/assets/${v.file}-phone-poster.webp" width="${v.w}" height="${v.h}" muted playsinline aria-label="${esc(v.label)}"></video>
    </div>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>
  </div>
</section>`;
};

// Screenshots of Viaduct's device installs, for the guides with no recording
// to show (2x captures from the app's UI tour).
const SHOTS = {
  sheet: { src: 'viaduct-device-install-dark.webp', w: 1120, h: 1520,
    alt: "Viaduct's sheet for installing Raindrop.io on an iPhone or iPad, listing an iPhone 15 Pro connected by cable, a work iPhone connected over Wi-Fi and a locked iPad Air" },
  devices: { src: 'viaduct-settings-devices-dark.webp', w: 1360, h: 1898,
    alt: "Viaduct's Settings, Extensions: an iPhone 15 Pro ticked under Install every extension on, and under Momentum its version on that iPhone, renewing in 4 days" },
};

// The demonstration for a guide with no recording: the same steps beside a
// framed screenshot (a SHOTS key). It has no data-demo, so the page loads
// neither the scroll engine nor guide.js.
const stillAct = (heading, shot, steps, note) => {
  const s = SHOTS[shot];
  return `
<section class="demo demo--still" aria-labelledby="demo-h" style="--ar:${s.w} / ${s.h}">
  <div class="demo__stage">
    <h2 id="demo-h">${heading}</h2>
    ${stepsList(steps)}
    <figure class="frame demo__frame"><div class="demo__slot">
      <img src="/viaduct/assets/${s.src}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" decoding="async" />
    </div>${note ? `<figcaption>${note}</figcaption>` : ''}</figure>
  </div>
</section>`;
};

// The first step of every demonstration, which the recordings don't show.
const setupStep = (rest) => [`<strong><a href="/viaduct/">Get Viaduct</a> and run its setup.</strong> ${rest}`, null];
// What setup asks for. Its own button says "Continue Without Xcode", and what
// Xcode adds is answered on the product page (#faq-xcode).
const XCODE = "You don't need Xcode, but it's free and recommended.";

// The price, said once, in the one place on each page a reader looks for it.
const PRICE_FAQ = ['What does Viaduct cost?',
  'The first 2 conversions are free, and Viaduct removes them after 7 days. A license is $19 once: it converts as many as you like, keeps them installed and adds installs on your iPhone or iPad.'];

// Every extension page's row about iPhone and iPad: generic, plus what the
// extension's limit and its `ios` note say differs there.
const IPHONE_GUIDE = '/viaduct/guides/chrome-extensions-on-iphone-ipad/';
const phoneRow = (x) => ledger('On iPhone and iPad', `    <p>With a license, Viaduct also installs ${esc(x.name)} in Safari on your iPhone or iPad, updates it there when the Mac copy updates, and signs it again before a free Apple ID's 7 days run out. Switch it on in the device's Settings › Apps › Safari › Extensions.${x.limit ? " What it can't do on the Mac, it can't do there either." : ''}${x.ios ? ` ${esc(x.ios)}` : ''}</p>
    <p><a href="${IPHONE_GUIDE}">Chrome extensions on iPhone and iPad</a></p>`);

// These pages run no inline JavaScript: the scripts are the first-party
// /assets/footer.js, /assets/attribution.js, /assets/analytics.js and
// /viaduct/assets/nav.js, plus the Umami tracker analytics.js loads from
// cloud.umami.is, which reports to gateway.umami.is. The fonts are the site's
// own (/assets/fonts.css). frame-ancestors is ignored when a policy arrives via
// <meta>, so framing is not covered here.
const CSP = "default-src 'self'; script-src 'self' https://cloud.umami.is https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com; media-src 'self' blob:; connect-src 'self' https://gateway.umami.is https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com; form-action 'self'; base-uri 'self'; object-src 'none'; frame-src https://www.googletagmanager.com https://td.doubleclick.net; upgrade-insecure-requests";

// Social card: one image for the whole section, cropped to the 1.91:1 the
// scrapers want. JPEG rather than the .webp hero because several scrapers still
// refuse to render WebP cards.
const OG_IMAGE = `${SITE}/viaduct/assets/viaduct-og.jpg`;
const OG_IMAGE_W = 1200;
const OG_IMAGE_H = 630;
const OG_IMAGE_ALT = "A large jigsaw piece with the Viaduct icon set into its side, carrying the line: Chrome extensions now fit in Safari";

// The homepage defines this node; the pages here point at it by @id and keep the
// name and url so each block still stands on its own.
const ORG = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Wodiom', url: `${SITE}/` };

// [name, url] pairs, root first. The last crumb is the page itself and has no url.
const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(item && { item }) })),
});

// Escaping "<" keeps a stray "</script>" inside any interpolated string from
// closing the block early.
const ldjson = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

// `demo`: the page has a demonstration, so it loads the scroll-craft engine's
// stylesheet here and the engine with guide.js at the end of the body.
function head({ title, description, canonical, jsonld, css = '', demo = false }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta http-equiv="Content-Security-Policy" content="${CSP}" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<link rel="icon" type="image/png" href="/viaduct/assets/viaduct-icon-dark.png" />
<link rel="apple-touch-icon" href="/viaduct/assets/viaduct-icon-dark.png" />
<link rel="manifest" href="/viaduct/assets/viaduct.webmanifest" />
<meta name="theme-color" content="#0B0F0E" />
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${canonical}" />
<meta property="og:site_name" content="Wodiom" />
<meta property="og:locale" content="en_US" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:type" content="article" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${OG_IMAGE}" />
<meta property="og:image:width" content="${OG_IMAGE_W}" />
<meta property="og:image:height" content="${OG_IMAGE_H}" />
<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${OG_IMAGE}" />
<link rel="preload" href="/assets/fonts/cabinet-grotesk-800.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/assets/fonts.css?v=1" />
<link rel="stylesheet" href="/viaduct/assets/nav.css?v=8" />${demo ? `
<link rel="stylesheet" href="/viaduct/assets/scrollcraft.css?v=2" />` : ''}
<style>${CSS}${css}</style>
<script type="application/ld+json">
${ldjson(jsonld)}
</script>
<script defer src="/assets/analytics.js"></script>
</head>`;
}

// `top` is the head (pageTop), which spans the window; `inner` is the rest, in
// the page's column. `updated` is the ISO date the page prints at its foot,
// beside the trademark note; the hub, which has no date, passes none.
function chrome(top, inner, updated, script) {
  const demo = inner.includes('data-demo');
  return `
<body>
<header id="nav" class="nav">
  <nav class="nav-pill" aria-label="Primary">
    <a href="/viaduct/" class="brand" aria-label="Viaduct home">
      <img src="/viaduct/assets/viaduct-appicon.png" width="21" height="21" alt="">
      <span>Viaduct</span>
    </a>
    <div class="nav-links">
      <a href="/viaduct/#how">How it works</a>
      <a href="/viaduct/#features">Features</a>
      <a href="/viaduct/#pricing">Pricing</a>
      <a href="/viaduct/#faq">FAQ</a>
      <a href="/viaduct-cli/">CLI</a>
    </div>
    <div class="nav-actions">
      <a href="${DMG}" class="btn-ghost btn-sm nav-download">Download</a>
      <a href="/viaduct/#pricing" class="btn-teal btn-sm">Buy</a>
    </div>
  </nav>
</header>
<main>${top}
<div class="wrap">
${inner}
<div class="meta">${updated ? `
  <p>Updated <time datetime="${updated}">${longDate(updated)}</time></p>` : ''}
  <p>All extension names are trademarks of their respective owners. Viaduct is not affiliated with or endorsed by the developers of the extensions listed here, nor by Apple or Google. Viaduct converts extensions locally on your Mac; nothing is redistributed.</p>
</div>
</div>
</main>
<div id="site-footer"></div>
<script src="/assets/footer.js" data-product="Viaduct" data-links-only="1" data-links="Viaduct|/viaduct/, All extensions|/viaduct/extensions/, How it works|/viaduct/#how, Privacy|/viaduct/privacy.html, Terms|/viaduct/terms.html"></script>
<noscript>
  <footer style="border-top:1px solid var(--hair);padding:40px 0 56px;font-size:14px;color:var(--mute)">
    <div style="max-width:1080px;margin:0 auto;padding:0 24px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:16px">
      <span style="font-family:'Cabinet Grotesk','Inter',sans-serif;font-size:16px;color:var(--ink)"><a href="/" style="color:inherit;text-decoration:none">Wodiom</a> · Viaduct</span>
      <div style="display:flex;gap:20px;flex-wrap:wrap">
        <a href="/viaduct/" style="color:var(--mute);font-weight:500;text-decoration:none">Viaduct</a>
        <a href="/viaduct/extensions/" style="color:var(--mute);font-weight:500;text-decoration:none">All extensions</a>
        <a href="/viaduct/#how" style="color:var(--mute);font-weight:500;text-decoration:none">How it works</a>
        <a href="/viaduct/privacy.html" style="color:var(--mute);font-weight:500;text-decoration:none">Privacy</a>
        <a href="/viaduct/terms.html" style="color:var(--mute);font-weight:500;text-decoration:none">Terms</a>
      </div>
    </div>
  </footer>
</noscript>
<script src="/viaduct/assets/nav.js?v=8"></script>
<script src="/assets/attribution.js"></script>
<script src="/assets/handoff.js"></script>${script ? `
<script src="${script}"></script>` : ''}${demo ? `
<script src="/viaduct/assets/scrollcraft.js?v=2"></script>
<script src="/viaduct/assets/guide.js?v=3"></script>` : ''}
</body>
</html>`;
}

function extensionPage(x) {
  const store = x.offStore ? x.offStore.url : STORE(x.id);
  const canonical = `${SITE}/viaduct/extensions/${x.slug}/`;
  const updated = lastmod(canonical);
  const h1 = x.h1 || `Run ${x.name} in Safari`;
  const title = `${h1} · Viaduct`;
  const status = !x.official ? 'has no official Safari version'
    : x.official.paid ? 'has a paid official Safari version'
    : x.official.port ? 'has an official Safari port'
    : 'has an official Safari option';
  // Built from the extension's own fields. Past 160 characters the desc goes,
  // so the part that says what happens in Safari survives the snippet.
  const tail = x.limit ? x.limit[1]
    : x.official ? `Or run the ${x.official.paid ? 'free ' : ''}Chrome version with Viaduct.`
    : 'Viaduct converts the Chrome version for Safari.';
  const full = `${x.name}, ${x.desc}, ${status}. ${tail}`;
  const description = x.summary || (full.length <= 160 ? full : `${x.name} ${status}. ${tail}`);

  // TechArticle: this page is a how-to for one extension. dateModified is the
  // date the page prints as "Updated"; no author names and no ratings, because
  // nothing on the page sources them.
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: h1,
        description,
        url: canonical,
        inLanguage: 'en-US',
        image: OG_IMAGE,
        dateModified: updated,
        author: ORG,
        publisher: ORG,
        about: {
          '@type': 'SoftwareApplication',
          name: x.name,
          description: blurb(x),
          applicationCategory: 'BrowserApplication',
          url: store,
        },
      },
      breadcrumbs([['Viaduct', `${SITE}/viaduct/`], ['Extensions', `${SITE}/viaduct/extensions/`], [x.name]]),
    ],
  };

  // One sentence under the headline: the limit when there is one, otherwise
  // where it stands against its developer's own Safari version.
  const lede = x.limit ? esc(x.limit[1])
    : x.official?.paid ? `${esc(x.name)} has a paid Safari version. Viaduct runs the free Chrome one instead.`
    : x.official?.port ? 'Its developer makes a Safari version too. Viaduct runs the Chrome one you already know.'
    : x.official ? 'Viaduct converts the Chrome version into a Safari extension on your Mac.'
    : 'It has no Safari version. Viaduct converts the Chrome one into a Safari extension on your Mac.';

  // Off the store, the package comes from the developer and gets dropped on
  // Viaduct; on it, the store's "Add to Safari" button does the work. The
  // times are where each step starts in the recording.
  const prompt = x.official?.prompt;
  const own = ownRecording(x);
  const rec = own || VIDEOS[x.offStore ? 'drop' : 'store'];
  const steps = x.offStore ? [
    setupStep(XCODE),
    [`<strong>Download the .zip from <a href="${store}" rel="noopener">${esc(x.offStore.label)}</a>.</strong> It's no longer on the Chrome Web Store.`, null],
    ['<strong>Drop the .zip on Viaduct and click Convert &amp; Install.</strong> Building and signing takes a minute or two.', rec.at.drop],
    ['<strong>Switch it on</strong> in Safari → Settings → Extensions.', rec.at.on],
  ] : [
    setupStep(`It turns on the Add to Safari button. ${XCODE}`),
    [`<strong>Open <a href="${store}" rel="noopener">${esc(x.name)} on the Chrome Web Store</a> in Safari.</strong>`, rec.at.open],
    [`<strong>Click Add to Safari${prompt ? ', then Convert Anyway' : ''}.</strong> ${prompt ? 'Viaduct first offers the official Safari version, then ' : 'Viaduct '}downloads, converts and signs it.`, rec.at.click],
    ["<strong>Switch it on</strong> in Safari → Settings → Extensions, and it's in your toolbar.", rec.at.on],
  ];

  const off = x.official && x.official.label.match(/^(.*?)\s*\(([^)]*)\)$/);
  const officialAnswer = x.official && `Yes: <a href="${x.official.url}" rel="noopener">${esc(off ? off[1] : x.official.label)}</a>${off ? ` (${esc(off[2])}${x.official.paid ? ', paid' : ''})` : ''}. ${x.official.paid
    ? 'The Chrome version is free; buying the Safari one supports its developer.'
    : esc(x.official.note || (prompt ? 'Viaduct offers it before converting the Chrome one.' : ''))}`.trim();

  return head({ title, description, canonical, jsonld, demo: !x.gone }) + chrome(pageTop({
    crumbs: `<a href="/viaduct/">Viaduct</a> / <a href="/viaduct/extensions/">Extensions</a> / ${esc(x.name)}`,
    // The name keeps a line to itself.
    h1: esc(h1).replace(/ in Safari$/, ' <br>in Safari'),
    lede,
    seat: icon(x.slug),
    ...(x.gone ? { action: `<div class="top__actions">
      <a href="/viaduct/extensions/" class="btn-cream btn-lg">Extensions that do work</a>
    </div>` } : { art: still(own || VIDEOS[x.offStore ? 'drop' : 'store']) }),
  }), x.gone ? `
${faqRow([
    ['Why did it stop?', esc(x.limit[0])],
    [x.faq.q, x.faq.html],
  ])}
${moreLine([
    ...related(x).map((y) => [y.name, `/viaduct/extensions/${y.slug}/`]),
    ['Every extension', '/viaduct/extensions/'],
  ])}` : `
${demoAct('Install it', rec, steps, own || x.slug === 'dark-reader' ? ''
    : x.offStore ? "Recorded with Dark Reader's .crx. A .zip goes the same way." : 'Recorded with Dark Reader. Every store install goes the same way.')}${x.fix || x.shot ? `
${ledger(`${esc(x.name)} in Safari`, `${x.fix ? `    <p>${esc(x.fix)}</p>` : ''}${x.shot ? `
    <figure class="frame"><img src="${x.shot.src}" width="${x.shot.width}" height="${x.shot.height}" alt="${esc(x.shot.alt)}" loading="lazy" decoding="async" /></figure>` : ''}`)}` : ''}
${phoneRow(x)}
${faqRow([
    ...(x.official ? [['Does its developer make one for Safari?', officialAnswer]] : []),
    ...(x.limit ? [["Why doesn't all of it work?", esc(x.limit[0])]] : []),
    ...(x.faq ? [[x.faq.q, x.faq.html || esc(x.faq.a)]] : []),
    ['Is it the real extension, or a clone?', x.offStore
      ? 'The real one. Viaduct converts the package its developers publish and adds fixes where Safari behaves differently.'
      : 'The real one. Viaduct downloads the same package Chrome installs from the Web Store and adds fixes where Safari behaves differently.'],
    ['Will it update itself?', x.offStore
      ? "Not by itself. Viaduct's weekly update check only covers Chrome Web Store installs, so drop each new release on Viaduct yourself."
      : "With a license, yes. Turn on Update Chrome Web Store extensions weekly in Viaduct's settings, and it rebuilds the extension when the store has a new version."],
    PRICE_FAQ,
  ])}
${moreLine([
    ...related(x).map((y) => [y.name, `/viaduct/extensions/${y.slug}/`]),
    [GENERAL.crumb, `/viaduct/extensions/${GENERAL.slug}/`],
    ['Every extension', '/viaduct/extensions/'],
  ])}`, updated);
}

// The general guide: what Safari will load, and the three ways to get a Chrome
// extension into it. Apple's packager is described only as Apple's own page
// (APPLE_PACKAGER) documents it; the Viaduct facts come from the same sources
// as the extension guides.
const GENERAL = {
  slug: 'chrome-extensions-in-safari',
  h1: 'How to use Chrome extensions in Safari',
  crumb: 'Chrome extensions in Safari',
};
const APPLE_PACKAGER = 'https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari';
const APPLE_COMPAT = 'https://developer.apple.com/documentation/safariservices/assessing-your-safari-web-extension-s-browser-compatibility';
const APPLE_RUNNING = 'https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension';
const APPLE_ACCOUNT = 'https://developer.apple.com/help/account/basics/about-your-developer-account';
const APPLE_IOS_EXT = 'https://support.apple.com/guide/iphone/get-extensions-iphab0432bf6/ios';
const KAGI_IOS = 'https://help.kagi.com/orion/browser-extensions/ios-ipados-extensions.html';

// Topic guides under /viaduct/guides/<slug>/: questions people search for that
// aren't about one extension. Same sourcing rule as EXTENSIONS: Viaduct facts
// from the app as it ships (../viaduct-app) and its media kit, never the CLI;
// Safari and Apple facts from Apple's documentation, linked where they're used;
// a competitor's from its own documentation, with the date it was checked.
//
// crumb    = the short name in the breadcrumb and in guide lists.
// title    = the <title> when it should differ from h1 (the search phrase).
// os       = the systems the guide is about, for its JSON-LD (default macOS).
// demo     = [heading, recording (a VIDEOS key), steps, note]: the page's peak.
// still    = [heading, screenshot (a SHOTS key), steps, note]: the peak for a
//            guide no recording shows.
// sections = [heading, HTML body] pairs after it, one ledger row each.
// faqs     = [question, HTML answer] pairs.
const { store: ST, drop: DR, batch: BA } = Object.fromEntries(Object.entries(VIDEOS).map(([k, v]) => [k, v.at]));
const BATCH_NOTE = 'Recorded converting TWP. Import from Chrome converts each of yours the same way.';

const GUIDES = [
  {
    slug: 'safari-extension-7-day-limit',
    h1: 'Why your Safari extension stops working after 7 days',
    crumb: 'The 7-day limit',
    description: 'Safari forgets Allow unsigned extensions every time it quits, and a free Apple ID signs in 7-day periods. What each limit does, and how Viaduct signs.',
    lede: "Two different limits turn off an extension that didn't come from the App Store. One resets every time Safari quits. The other runs on a 7-day clock.",
    demo: ['Keep it switched on', 'store', [
      setupStep('It walks you through installing Xcode, which is free and recommended.'),
      ['<strong>Add your Apple ID in Xcode → Settings → Accounts.</strong> A free one works. Signing in under System Settings is a different thing.', null],
      ["<strong>Click Add to Safari</strong> on the extension's store page. Viaduct signs it with that Apple ID.", ST.click],
      ['<strong>Switch it on.</strong> Signed, it stays on after Safari quits.', ST.on],
    ]],
    sections: [
      ['Safari forgets the setting', `
    <p>Without an Apple signature, an extension only loads while Allow unsigned extensions is on in Safari → Settings → Developer, and <a href="${APPLE_RUNNING}" rel="noopener">Apple's documentation</a> says that setting "resets when you quit Safari". Add Temporary Extension lasts even less: 24 hours, or until you quit. Without Xcode, Viaduct installs extensions this way and adds them back each time Safari opens.</p>`],
      ['A free Apple ID signs for 7 days', `
    <p><a href="${APPLE_ACCOUNT}" rel="noopener">Apple's account help</a> gives a free Apple ID's personal team 10 app IDs and provisioning profiles that "expire 7 days from issuance". Apple writes that about installing apps on a device and doesn't say how it applies to Safari extensions on a Mac. If a converted extension ever stops loading, convert it again from Recently converted in Viaduct's window. On an iPhone or iPad the 7 days do apply, and <a href="/viaduct/guides/iphone-extension-7-day-limit/">the iPhone guide</a> covers them.</p>`],
    ],
    faqs: [
      ['Xcode says I have no signing certificate',
        'Xcode makes one only when you ask. In Xcode → Settings → Accounts, select your Apple ID, click Manage Certificates, click + and choose Apple Development. Then convert again.'],
      ['What if I convert without an Apple ID in Xcode?',
        'Viaduct warns you first. If you convert anyway, the extension has no signature, and Safari turns it off every time it quits.'],
      ['Can I keep extensions on without Xcode?',
        'Yes. Viaduct adds them back each time Safari opens and can enter your Mac password when Safari asks for it. With Xcode they stay signed, so Safari never asks.'],
      ["Is this the 7 days Viaduct's free plan mentions?",
        "No, that one is Viaduct's own: the free plan converts 2 extensions and removes them after 7 days, however they're signed. A license is $19 once and keeps them."],
    ],
  },
  {
    slug: 'chrome-extension-to-safari-converter',
    h1: 'Convert any Chrome extension to Safari',
    title: 'Chrome extension to Safari converter for Mac',
    crumb: 'Chrome to Safari converter',
    description: 'Viaduct turns a Chrome extension from the Web Store, a file or your Chrome profile into a signed Safari extension and installs it. The steps, recorded.',
    lede: 'Viaduct is a Mac app that converts a Chrome extension and installs it in Safari. With Xcode, it also builds and signs it, so it stays installed.',
    demo: ['Convert one', 'drop', [
      setupStep(XCODE),
      ['<strong>Drop the extension on Viaduct.</strong> A .zip, a .crx or an unpacked folder. Viaduct checks it before converting.', DR.drop],
      ['<strong>Click Convert &amp; Install.</strong> Building and signing takes a minute or two.', DR.convert],
      ['<strong>Switch it on</strong> in Safari → Settings → Extensions.', DR.on],
    ]],
    sections: [
      ['Other ways in', `
    <p>From the Chrome Web Store it's one click: once Viaduct is set up, Add to Safari sits where Add to Chrome was. For the extensions you already use, <a href="/viaduct/guides/move-chrome-extensions-to-safari/">Import from Chrome</a> converts them in one batch.</p>`],
      ['What it fixes', `
    <p>Safari runs most of Chrome's extension APIs, but some behave differently. Viaduct patches the differences it knows about, which is why <a href="/viaduct/extensions/dark-reader/">Dark Reader's</a> popup buttons work after conversion. Features built on something Safari doesn't have still won't work: converted <a href="/viaduct/extensions/ublock-origin/">uBlock Origin</a> hides ads but can't stop them loading.</p>`],
    ],
    faqs: [
      ['Do I need Xcode?',
        "No. Without it, Viaduct adds your extensions back each time Safari opens, and extensions that save files or talk to an app on your Mac lose those parts. It's free and recommended, though: with it, your extensions stay installed, Safari never asks for your password, and they can go to your iPhone or iPad. Viaduct runs Xcode for you, so you never build anything in it yourself."],
      ['Does Viaduct upload my extension anywhere?',
        'No. It downloads from the Chrome Web Store when you install from there, and converts on your Mac.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'move-chrome-extensions-to-safari',
    h1: 'Move your Chrome extensions to Safari',
    crumb: 'Move from Chrome',
    description: 'Switching from Chrome or Brave? Viaduct lists the extensions in every profile, converts the ones you pick for Safari and brings their settings along.',
    lede: 'Viaduct reads the extensions you already have in Chrome and other Chromium browsers, converts the ones you pick and brings their settings along.',
    demo: ['Move them over', 'batch', [
      setupStep('When it asks to read your browsers, click Allow Access.'),
      ['<strong>Choose File → Import from Chrome.</strong> It lists the extensions in Chrome, Brave, Edge, Arc, Vivaldi and Opera, profile by profile.', null],
      ['<strong>Tick the ones you want and click Convert.</strong> Their saved settings come along.', BA.convert],
      ['<strong>Switch them on.</strong> When the batch finishes, click Open Safari Settings.', BA.on],
    ], BATCH_NOTE],
    sections: [
      ['What stays behind', `
    <p>Themes and Chrome apps aren't listed. An extension with an official Safari version starts unticked, with a link to that version. Some rely on Chrome features Safari doesn't have, like <a href="/viaduct/extensions/xbrowsersync/">xBrowserSync</a>, which can't reach Safari's bookmarks. <a href="/viaduct/extensions/">The extension list</a> shows the known limits.</p>`],
    ],
    faqs: [
      ['What about bookmarks, history and passwords?',
        'Safari imports those itself from File → Import From Browser → Google Chrome, as <a href="https://support.apple.com/guide/safari/import-bookmarks-and-passwords-ibrw1015/mac" rel="noopener">Apple describes</a>.'],
      ['Can I move them all on the free plan?',
        'Two of them, kept for 7 days. A license is $19 once and converts the rest, and the import list shows how many of your picks need it.'],
      ['Moving to a new Mac too?',
        "In Viaduct, Settings → Extensions → Move to another Mac exports everything you've converted as one file. Import it on the new Mac and Viaduct converts them again there."],
    ],
  },
  {
    slug: 'install-crx-file-mac',
    h1: 'Install a .crx file or unpacked extension in Safari on Mac',
    crumb: 'Install a .crx file',
    description: "Safari can't open a .crx file. Viaduct converts a .crx, a .zip or an unpacked extension folder into a Safari extension on your Mac and installs it.",
    lede: "Safari can't open a .crx. Viaduct converts it into a Safari extension and installs it, and does the same for a .zip or an unpacked folder.",
    demo: ['Install it', 'drop', [
      setupStep(XCODE),
      ['<strong>Drop the .crx, .zip or folder on Viaduct.</strong> Any folder with a <code>manifest.json</code> in it works.', DR.drop],
      ['<strong>Click Convert &amp; Install.</strong> Building and signing takes a minute or two.', DR.convert],
      ['<strong>Switch it on</strong> in Safari → Settings → Extensions.', DR.on],
    ]],
    sections: [
      ['What a .crx is', `
    <p>It's how the Chrome Web Store ships an extension: a zip of its files with a signature header on the front. Safari can't open that format, so a <code>.crx</code> has to be converted first.</p>`],
      ['From GitHub', `
    <p>Download the project's release <code>.zip</code>, or the repository from Code → Download ZIP, and drop that on Viaduct; it finds the <code>manifest.json</code> inside. If the repository only gets one once it's built, run its build steps first and drop the folder they produce.</p>`],
    ],
    faqs: [
      ['Can Safari load it without converting?',
        'Only to test it: with its developer features on, Settings → Developer → Add Temporary Extension loads a folder or .zip, and Safari removes it after 24 hours or when you quit. Without Xcode, Viaduct uses the same button and adds the extension back each time Safari opens.'],
      ['Will it update itself?',
        'No. A file has nothing to check for updates, so drop each new version on Viaduct. Extensions installed from the Chrome Web Store can update weekly with a license.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'safari-web-extension-converter-alternative',
    h1: "An alternative to Apple's Safari extension converter",
    title: "An alternative to Apple's safari-web-extension-converter",
    crumb: "Apple's converter, compared",
    description: "Apple's safari-web-extension-converter gives you an Xcode project to build, sign and fix. Viaduct converts, signs and installs a Chrome extension in one go.",
    lede: "Apple's tool, now called safari-web-extension-packager, wraps an extension in an Xcode project. Building it, signing it and fixing what Safari runs differently is left to you.",
    css: VS_CSS,
    demo: ['Viaduct does all of it', 'drop', [
      setupStep(XCODE),
      ["<strong>Drop the extension's folder on Viaduct.</strong> Or its .zip or .crx.", DR.drop],
      ["<strong>Click Convert &amp; Install.</strong> Viaduct runs Apple's packager, patches what Safari handles differently, then builds and signs the app.", DR.convert],
      ["<strong>Switch it on.</strong> It's installed in Safari, with no Xcode project to keep.", DR.on],
    ]],
    sections: [
      ["What Apple's tool does", `
    <p>It comes with Xcode. Run it in Terminal on the extension's folder:</p>
    <pre><code>xcrun <span class="nw">safari-web-extension-packager</span> /path/to/extension</code></pre>
    <p>It used to be called <code>safari-web-extension-converter</code>. It creates an Xcode project with a Mac or iOS app that installs the extension, and warns about manifest keys Safari doesn't support, as <a href="${APPLE_PACKAGER}" rel="noopener">Apple's guide</a> explains.</p>`],
      ['Side by side', waysTable('vs', 'Step', ["Apple's packager", 'Viaduct'], [
        ['Building', 'You open the project and build it in Xcode', 'Builds it with Xcode in the background'],
        ['Signing', 'You choose a team in Xcode', 'Signs with the Apple ID you added to Xcode'],
        ['Without Xcode', "Can't run, since it comes with Xcode", 'Installs it as a temporary extension and adds it back each time Safari opens'],
        ['APIs Safari handles differently', 'Warns about manifest keys and leaves the code as it is', 'Patches them while the extension runs'],
        ['Platforms', 'Mac and iOS', 'Mac, plus iPhone and iPad with a license'],
        ['Sharing it', 'Yes, with an Apple Developer Program membership', 'No, it builds for your own Mac, iPhone and iPad'],
      ].map((row) => row.map(esc)))],
    ],
    faqs: [
      ['Which one should I use?',
        "To publish an extension for other people, Apple's packager and the Apple Developer Program. To run a Chrome extension in your own Safari without keeping an Xcode project, Viaduct."],
      ['Can I get the Xcode project?', "No, Viaduct doesn't hand you one. Use Apple's packager when you want a project to edit."],
      ['Does it convert Manifest V2 extensions?', 'Yes, both V2 and V3.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'arc-to-safari',
    h1: 'Moving from Arc to Safari, extensions included',
    crumb: 'Arc to Safari',
    description: "Arc shut down on December 22, 2026, but its extensions are still on your Mac. Viaduct reads them from your Arc profiles and converts them for Safari.",
    lede: "Arc shut down on December 22, 2026, but your extensions and their settings are still on your Mac. Viaduct reads them from your Arc profile and converts them for Safari.",
    demo: ['Bring its extensions over', 'batch', [
      setupStep('When it asks to read your browsers, click Allow Access.'),
      ['<strong>Choose File → Import from Chrome.</strong> Arc is listed with each of its profiles.', null],
      ['<strong>Tick the extensions and click Convert.</strong> The settings they saved in Arc come along.', BA.convert],
      ['<strong>Switch them on.</strong> When the batch finishes, click Open Safari Settings.', BA.on],
    ], BATCH_NOTE],
    sections: [
      ['Before you delete Arc', `
    <p>Import first. Viaduct reads your extensions from Arc's data folder, <code>~/Library/Application Support/Arc</code>, and uninstaller apps often delete that folder along with Arc. Dragging Arc to the Trash on its own leaves it in place.</p>`],
      ['What happened to Arc', `
    <p>The Browser Company switched off Arc for Mac and Windows, along with Arc accounts, and points people to its other browser, Dia. Opening Arc now shows a goodbye note, but <a href="https://resources.arc.net/hc/en-us/articles/44412972248471-Arc-Sunset-Key-Dates-and-What-to-Expect" rel="noopener">what it stored on your Mac stays there</a>.</p>`],
    ],
    faqs: [
      ['Does Arc still have to work?', "No. Viaduct reads Arc's data folder on your Mac, so it doesn't matter that Arc no longer opens."],
      ['Will every Arc extension work in Safari?',
        'Most will. Some rely on Chrome features Safari doesn\'t have, and <a href="/viaduct/extensions/">the extension list</a> shows the known ones.'],
      ['What about bookmarks and passwords?',
        'Safari imports those directly only from Chrome and Firefox. Viaduct moves extensions, not browsing data.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'chrome-extensions-on-iphone-ipad',
    h1: 'How to use Chrome extensions on iPhone and iPad',
    crumb: 'Chrome extensions on iPhone',
    os: 'iOS, iPadOS',
    css: '.ways.two thead th:first-child { width:30%; }',
    description: 'Chrome for iPhone runs no extensions. Safari runs App Store ones, Orion loads some in beta, and Viaduct sends any Chrome extension from your Mac.',
    lede: 'Chrome and Edge on iPhone and iPad run no extensions. Safari runs the ones that come with App Store apps, Orion loads some Chrome extensions in beta, and Viaduct puts any Chrome extension into Safari on your iPhone or iPad from your Mac.',
    still: ['From your Mac', 'sheet', [
      ['<strong>Convert the extension with <a href="/viaduct/">Viaduct</a> on your Mac.</strong> From the Chrome Web Store it takes one click. Installs on a device need a license.', null],
      ['<strong>Connect the iPhone or iPad with a cable and tap Trust.</strong> Then turn on Developer Mode in its Settings › Privacy & Security and let it restart.', null],
      ["<strong>Click the phone button next to the extension</strong> in Viaduct's Settings → Extensions, pick the device and click Install.", null],
      ['<strong>On the device, switch it on</strong> in Settings › Apps › Safari › Extensions, and set its website access to Allow.', null],
    ], 'Shown for Raindrop.io. The sheet lists every device paired with the Mac.'],
    sections: [
      ['What each browser runs', waysTable('two', 'Browser', ['Extensions on iPhone and iPad'], [
        ['Chrome, Edge', 'None'],
        ['Safari', `The ones that come with apps from the App Store, as <a href="${APPLE_IOS_EXT}" rel="noopener">Apple describes</a>`],
        ['Orion', `Chrome and Firefox extensions in beta, inside Orion. <a href="${KAGI_IOS}" rel="noopener">Kagi says</a> fewer of them fully work than on a Mac`],
        ['Safari, with Viaduct', 'Any Chrome extension, converted and signed on your Mac'],
      ].map(([b, c]) => [esc(b), c]))],
      ['What the phone needs', `
    <p>It has to be paired with the Mac, have Developer Mode on, and be unlocked and in reach (by cable or on the same Wi-Fi) when Viaduct gets to it. If it's locked or away, Viaduct tries again later without asking you. You open Xcode once, during setup, to add your Apple ID, and after that Viaduct runs it in the background. With a free Apple ID, Apple allows 3 of these apps per device and signs each for 7 days, and Viaduct renews them before they run out: <a href="/viaduct/guides/iphone-extension-7-day-limit/">the 7-day limit on iPhone</a> explains it.</p>`],
    ],
    faqs: [
      ['Can I install from the Chrome Web Store on the iPhone?',
        "No. Safari on iPhone can't install from it, and Viaduct's Add to Safari button is on the Mac. Install there and the extension goes to the phone."],
      ['Does what works on the Mac work on the phone?',
        'Mostly. What an extension can\'t do in Safari on the Mac it can\'t do on an iPhone either, and Safari on iPhone and iPad has no developer tools panels. <a href="/viaduct/extensions/">Each extension\'s guide</a> notes what\'s known to differ.'],
      ['Does removing it on the Mac remove it from the phone?', 'No. Delete its app on the iPhone or iPad yourself.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'install-safari-extension-iphone-without-app-store',
    h1: 'Install a Safari extension on iPhone without the App Store',
    title: 'Sideload a Safari extension on iPhone without the App Store',
    crumb: 'Sideload on iPhone',
    os: 'iOS, iPadOS',
    description: 'Outside the App Store, a Safari extension has to be built, signed and installed on your iPhone or iPad with Xcode. Viaduct does all of it from your Mac.',
    lede: "Safari on iPhone and iPad runs extensions that come inside apps, and the usual place to get those is the App Store. Anything else has to be built and signed for your device, then installed from a Mac. Viaduct does that for you.",
    still: ['Sideload one', 'devices', [
      ["<strong>Convert it with <a href=\"/viaduct/\">Viaduct</a> on your Mac.</strong> Start from its Chrome Web Store page, a .zip, a .crx or the extension's folder.", null],
      ['<strong>Pair the device.</strong> Connect it with a cable, tap Trust, and turn on Developer Mode in Settings › Privacy & Security.', null],
      ["<strong>Tick it under Install every extension on</strong> in Viaduct's Settings → Extensions. Everything you convert goes there, or use the phone button for one at a time.", null],
      ['<strong>On the device, switch it on</strong> in Settings › Apps › Safari › Extensions.', null],
    ], 'Momentum is on the iPhone and renews in 4 days. On the iPad, Developer Mode is off.'],
    sections: [
      ['Doing it by hand', `
    <p>Apple's <code>safari-web-extension-packager</code> turns the extension into an Xcode project with an iOS app (<a href="${APPLE_PACKAGER}" rel="noopener">Apple's guide</a>). You build that app in Xcode, choose your Apple ID as the team and run it on the connected device. TestFlight is the other way in, and it needs an Apple Developer Program membership.</p>`],
      ['The catch with a free Apple ID', `
    <p><a href="${APPLE_ACCOUNT}" rel="noopener">Apple's account help</a> allows 3 apps per device and provisioning profiles that "expire 7 days from issuance", after which you rebuild and reinstall. Viaduct rebuilds and reinstalls on its own before the 7 days end, reusing the same app ID each time. <a href="/viaduct/guides/iphone-extension-7-day-limit/">The 7-day limit on iPhone</a> has the details.</p>`],
    ],
    faqs: [
      ['Do I need a paid Apple developer account?',
        'No. A free Apple ID signed in to Xcode works within those limits. A paid membership signs for a year and has no 3-app limit.'],
      ['Does the iPhone need to be jailbroken?',
        'No. The extension installs the way Xcode installs an app you are developing, which is why Developer Mode has to be on.'],
      ['Do I have to open Xcode?', 'Once, during setup, to add your Apple ID in Xcode → Settings → Accounts. After that Viaduct runs it in the background.'],
      PRICE_FAQ,
    ],
  },
  {
    slug: 'iphone-extension-7-day-limit',
    h1: 'Why sideloaded extensions stop working on iPhone after 7 days',
    crumb: 'The 7-day limit on iPhone',
    os: 'iOS, iPadOS',
    description: 'A free Apple ID signs apps on an iPhone or iPad for 7 days, 3 per device. Why a sideloaded Safari extension stops opening, and how Viaduct renews it.',
    lede: 'An extension sideloaded with a free Apple ID comes inside an app that Apple signs for 7 days. When the 7 days run out the app stops opening, and the extension stops working until the app is signed again.',
    still: ['Keep it renewed', 'devices', [
      ["<strong>Install it on the device from Viaduct.</strong> Use the phone button next to the extension in Settings → Extensions.", null],
      ['<strong>Leave Viaduct running.</strong> It opens at login and checks its devices once a day, then every hour once an install has under 2 days left.', null],
      ["<strong>Have the device unlocked and in reach now and then.</strong> By cable or on the same Wi-Fi. If it isn't, Viaduct tries again an hour later.", null],
      ['<strong>Check the date in Settings.</strong> Under each extension, every device shows the installed version and, as the date nears, when it renews.', null],
    ], 'Momentum renews on the iPhone in 4 days.'],
    sections: [
      ['Where the 7 days come from', `
    <p>A free Apple ID gets a personal team in Xcode. <a href="${APPLE_ACCOUNT}" rel="noopener">Apple's account help</a> says its provisioning profiles "expire 7 days from issuance", that it can install 3 apps per device, and that its 10 app IDs expire after 7 days too. Viaduct renews with the same app ID each time, so renewals don't use up new ones.</p>`],
      ['On a Mac it works differently', `
    <p>On a Mac, the extension that keeps switching off is usually an unsigned one that Safari forgets each time it quits. That has its own guide, <a href="/viaduct/guides/safari-extension-7-day-limit/">why your Safari extension stops working after 7 days</a>. The 7 days on this page belong to the app on the device.</p>`],
    ],
    faqs: [
      ['What if the phone is away for more than a week?',
        "The extension stops working until Viaduct reaches the device again and renews it. Viaduct starts 2 days before the end, and notifies you if there's less than a day left and it still can't reach the device."],
      ['Does a paid developer account avoid it?',
        'Yes. An Apple Developer Program membership signs for a year, and Viaduct renews before that runs out too.'],
      ['Why only 3 extensions per device?',
        "Apple lets a free Apple ID install 3 apps per device this way, and each extension is one app. Viaduct tells you when a device is full."],
      ["Is this the 7 days Viaduct's free plan mentions?",
        "No. The free plan has no device installs at all. Installing on an iPhone or iPad needs a license, $19 once."],
    ],
  },
  {
    slug: 'viaduct-vs-orion-iphone',
    h1: 'Viaduct vs Orion for Chrome extensions on iPhone',
    title: 'Viaduct vs Orion: Chrome extensions on iPhone and iPad',
    crumb: 'Viaduct vs Orion on iPhone',
    os: 'iOS, iPadOS',
    css: VS_CSS,
    description: "Orion runs Chrome and Firefox extensions on the iPhone itself, free, in beta. Viaduct installs Chrome extensions in Safari from your Mac. How they compare.",
    lede: "Orion, Kagi's browser, installs Chrome and Firefox extensions on the iPhone itself, for free, and runs them inside Orion. Viaduct converts Chrome extensions on your Mac and installs them in Safari on your iPhone or iPad.",
    still: ['With Viaduct', 'sheet', [
      ['<strong>Convert the extension in <a href="/viaduct/">Viaduct</a> on your Mac.</strong> With a license, it can go to your devices.', null],
      ['<strong>Pick the iPhone or iPad and click Install.</strong> It has to be paired, with Developer Mode on.', null],
      ['<strong>Switch it on in Safari</strong> from the device\'s Settings › Apps › Safari › Extensions.', null],
    ]],
    sections: [
      ['Side by side', `${waysTable('vs', 'Question', ['Orion', 'Viaduct'], [
        ['Where extensions run', 'In Orion', 'In Safari'],
        ['Which ones', 'Chrome and Firefox extensions, from their stores or a file', 'Chrome extensions, from the Chrome Web Store, a .zip, a .crx or a folder'],
        ['Installing', 'On the iPhone or iPad, from the store page', 'From your Mac, to a paired device'],
        ['Needs a Mac', 'No', 'Yes, with Xcode (free)'],
        ['Device setup', 'None', 'Developer Mode on. A free Apple ID allows 3 per device, each signed for 7 days at a time'],
        ['Status', 'Beta. Kagi says fewer extensions fully work on iOS because of limits Apple sets', 'Released'],
        ['Price', 'Free', '$19 once'],
      ].map((row) => row.map(esc)))}
    <p style="margin-top:20px">Orion's side comes from <a href="${KAGI_IOS}" rel="noopener">Kagi's own documentation</a>, checked on December 1, 2026.</p>`],
      ['When Orion is the better pick', `
    <p>If you don't have a Mac, Orion is the only one of the two you can use. It's also free, installs right on the phone with nothing to pair or renew, and runs Firefox add-ons as well. Pick Viaduct when you want to keep Safari as your browser on iPhone, or when an extension you need doesn't work in Orion yet.</p>`],
    ],
    faqs: [
      ['Can I use both?', "Yes. They don't share anything: Orion's extensions stay in Orion, and Viaduct's go to Safari."],
      ['Does Orion run Safari extensions?',
        `No. <a href="${KAGI_IOS}" rel="noopener">Kagi's documentation</a> says Safari extensions can't be used in Orion or any other browser but Safari.`],
      ['Do Chrome or Edge for iPhone run extensions?', 'No, neither runs any.'],
      PRICE_FAQ,
    ],
  },
];

const guideLinks = (gs) => gs.map((g) => [g.crumb, `/viaduct/guides/${g.slug}/`]);

function guidePage(g) {
  const canonical = `${SITE}/viaduct/guides/${g.slug}/`;
  const updated = lastmod(canonical);
  const title = `${g.title || g.h1} · Viaduct`;
  const i = GUIDES.indexOf(g);
  const others = [...GUIDES.slice(i + 1), ...GUIDES.slice(0, i)].slice(0, 3);

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: g.h1,
        description: g.description,
        url: canonical,
        inLanguage: 'en-US',
        image: OG_IMAGE,
        dateModified: updated,
        author: ORG,
        publisher: ORG,
        about: { '@type': 'SoftwareApplication', name: 'Safari', applicationCategory: 'BrowserApplication', operatingSystem: g.os || 'macOS' },
        mentions: { '@type': 'SoftwareApplication', '@id': `${SITE}/viaduct/#app`, name: 'Viaduct', url: `${SITE}/viaduct/` },
      },
      breadcrumbs([['Viaduct', `${SITE}/viaduct/`], [g.crumb]]),
    ],
  };

  return head({
    title,
    description: g.description,
    canonical,
    jsonld,
    css: g.css,
    demo: !!g.demo,
  }) + chrome(pageTop({
    crumbs: `<a href="/viaduct/">Viaduct</a> / ${esc(g.crumb)}`,
    h1: esc(g.h1),
    lede: esc(g.lede),
    art: g.demo ? still(VIDEOS[g.demo[1]]) : [`/viaduct/assets/${SHOTS[g.still[1]].src}`, SHOTS[g.still[1]].w, SHOTS[g.still[1]].h],
  }), `
${g.demo ? demoAct(...g.demo) : stillAct(...g.still)}
${g.sections.map(([h, body]) => ledger(esc(h), body)).join('\n')}
${faqRow(g.faqs)}
${moreLine([
    ...guideLinks(others),
    [GENERAL.crumb, `/viaduct/extensions/${GENERAL.slug}/`],
    ['Guides for each extension', '/viaduct/extensions/'],
  ])}`, updated);
}

function generalPage() {
  const canonical = `${SITE}/viaduct/extensions/${GENERAL.slug}/`;
  const updated = lastmod(canonical);
  const title = `${GENERAL.h1} on a Mac · Viaduct`;
  const description = "Safari can't install from the Chrome Web Store. Three ways to run a Chrome extension in it: an official Safari version, Apple's Xcode packager, or Viaduct.";

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: GENERAL.h1,
        description,
        url: canonical,
        inLanguage: 'en-US',
        image: OG_IMAGE,
        dateModified: updated,
        author: ORG,
        publisher: ORG,
        about: { '@type': 'SoftwareApplication', name: 'Safari', applicationCategory: 'BrowserApplication', operatingSystem: 'macOS' },
        mentions: { '@type': 'SoftwareApplication', '@id': `${SITE}/viaduct/#app`, name: 'Viaduct', url: `${SITE}/viaduct/` },
      },
      breadcrumbs([['Viaduct', `${SITE}/viaduct/`], ['Extensions', `${SITE}/viaduct/extensions/`], [GENERAL.crumb]]),
    ],
  };

  // Each way: its name, then one cell per column in cols.
  const cols = ["Who it's for", 'What you need', 'What you get'];
  const ways = [
    ['An official Safari version', 'Anyone, if one exists',
      "The App Store, or the developer's site. Some are paid.",
      "The developer's own Safari build, which can differ from the Chrome one"],
    ["Apple's packager", 'Developers', "Xcode and the extension's files",
      "An Xcode project to build and sign yourself. Fixing what Safari doesn't support is up to you."],
    ['Viaduct', 'Everyone else', 'macOS 13 or later. Xcode (free) is recommended, and Viaduct runs it for you',
      'The Chrome extension itself, converted, signed and installed, with fixes where Safari behaves differently'],
  ];

  const linked = (xs) => andList(xs.map((x) => `<a href="/viaduct/extensions/${x.slug}/">${esc(x.name)}</a>`));
  const limited = linked(EXTENSIONS.filter((x) => x.limit && !x.gone));
  const gone = linked(EXTENSIONS.filter((x) => x.gone));

  return head({
    title,
    description,
    canonical,
    jsonld,
    css: '.ways.three thead th { width:22%; } .ways.three thead th:nth-child(3) { width:24%; } .ways.three thead th:last-child { width:32%; }',
    demo: true,
  }) + chrome(pageTop({
    crumbs: `<a href="/viaduct/">Viaduct</a> / <a href="/viaduct/extensions/">Extensions</a> / ${esc(GENERAL.crumb)}`,
    h1: esc(GENERAL.h1),
    lede: "Safari can't install from the Chrome Web Store, but most Chrome extensions still run in it once they're packaged inside a Mac app. Viaduct does that from the store page.",
    art: still(VIDEOS.store),
  }), `
${demoAct('With Viaduct', 'store', [
    setupStep(`It turns on the Add to Safari button. ${XCODE}`),
    ['<strong>Open the extension\'s page on the <a href="https://chromewebstore.google.com/" rel="noopener">Chrome Web Store</a> in Safari.</strong>', ST.open],
    ['<strong>Click Add to Safari.</strong> Viaduct downloads, converts and signs it.', ST.click],
    ["<strong>Switch it on</strong> in Safari → Settings → Extensions, and it's in your toolbar.", ST.on],
  ])}
${ledger('Three ways', `${waysTable('three', 'Way', cols, ways.map((row) => row.map(esc)))}
    <p style="margin-top:20px">Check for an official version first: <a href="/viaduct/extensions/">the extension list</a> shows which popular extensions have one. For Apple's packager, <a href="/viaduct/guides/safari-web-extension-converter-alternative/">the comparison</a> has the command.</p>`)}
${faqRow([
    ["What won't work in Safari?",
      `Features built on an API Safari doesn't have, such as some sign-in flows or blocking network requests. Viaduct patches many differences, but that's why ${limited} only partly work and ${gone} has stopped working.`],
    ['Can Safari load an extension without an app?',
      "Yes, as a temporary extension. With Safari's developer features turned on, Settings → Developer → Add Temporary Extension loads a folder or .zip, and Safari removes it after 24 hours or when you quit. Viaduct installs extensions this way when Xcode isn't there, and adds them back each time Safari opens."],
    ['Does this work on iPhone or iPad?',
      `Yes, with a license. Viaduct converts the extension on your Mac and installs it in Safari on your iPhone or iPad, then keeps it updated and signed. Chrome on iPhone runs no extensions. <a href="${IPHONE_GUIDE}">The iPhone guide</a> has the steps.`],
    PRICE_FAQ,
  ])}
${namesRow('Extensions', EXTENSIONS.map((x) => [x.name, `/viaduct/extensions/${x.slug}/`]))}
${moreLine(guideLinks(GUIDES))}`, updated);
}

function hubPage() {
  const canonical = `${SITE}/viaduct/extensions/`;
  const groups = categories();
  const title = 'Chrome extensions you can run in Safari · Viaduct';
  const description = 'Popular Chrome extensions in Safari, with their official Safari versions, known limits and a guide for each: uBlock Origin, Tampermonkey, MetaMask and more.';
  // The general guide comes first on the page, then the extension guides, then
  // the topic guides.
  const items = [
    [GENERAL.h1, `${SITE}/viaduct/extensions/${GENERAL.slug}/`],
    ...groups.flatMap(([, xs]) => xs).map((x) => [x.h1 || `Run ${x.name} in Safari`, `${SITE}/viaduct/extensions/${x.slug}/`]),
    ...GUIDES.map((g) => [g.h1, `${SITE}/viaduct/guides/${g.slug}/`]),
  ];
  return head({
    title,
    description,
    canonical,
    // The search works through find.js, so without scripts it isn't there. It
    // is what this page is for, so it stands where the buttons do on a guide.
    // The categories sit closer than a guide's rows: most hold one extension.
    css: `.top + .wrap { padding-top:40px; }
.row { padding:clamp(24px,2.6vw,34px) 0; }
.find { max-width:27rem; margin-top:calc(28 * var(--u)); }
.find input { display:block; width:100%; height:54px; padding:0 22px; font:400 17px/1 Inter,system-ui,sans-serif; color:var(--cream); background:rgba(9,24,21,.5); border:1px solid rgba(244,241,232,.28); border-radius:999px; -webkit-appearance:none; appearance:none; }
.find input::placeholder { color:#BFDAD5; opacity:1; }
.find input:focus-visible { outline:2px solid var(--cream); outline-offset:2px; }
.find input::-webkit-search-cancel-button { filter:invert(1) grayscale(1); }
.find__none { margin:18px 0 0; }
.find__none a { text-decoration:underline; text-underline-offset:3px; }
@media (scripting:none) { .find { display:none; } }`,
    // The hub is an index, not a guide, so it describes itself as a collection and
    // lists the guides it links to, in the order the page shows them, rather than
    // claiming to be one of them.
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonical,
          inLanguage: 'en-US',
          image: OG_IMAGE,
          publisher: ORG,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, url })),
          },
        },
        breadcrumbs([['Viaduct', `${SITE}/viaduct/`], ['Extensions']]),
      ],
    },
  }) + chrome(pageTop({
    crumbs: '<a href="/viaduct/">Viaduct</a> / Extensions',
    h1: 'Chrome extensions, running in Safari',
    lede: `Each extension here has a guide: whether its developer makes a Safari version, what changes once Viaduct converts it, and how to install it. New to this? Start with <a href="/viaduct/extensions/${GENERAL.slug}/">how Chrome extensions get into Safari</a>.`,
    art: still(VIDEOS.store),
    action: `<div class="find" role="search">
  <label for="find" class="sr">Find an extension</label>
  <input id="find" type="search" placeholder="Dark Reader, Vimium, Keepa" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" />
  <p class="find__none" id="find-none" hidden>There's no guide for <b></b> here, but Viaduct isn't limited to this list. <a href="/viaduct/">Get Viaduct</a> and try it: your first 2 conversions are free, and it tells you first if an extension can't work in Safari.</p>
  <p class="sr" id="find-count" role="status"></p>
</div>`,
  }), `
${groups.map(([category, xs]) => ledger(esc(category), `    <table class="compat" aria-labelledby="${slugify(category)}-h">
      <colgroup><col class="c-ext" /><col class="c-off" /><col /></colgroup>
      <thead><tr><th scope="col"><span class="sr">Extension</span></th><th scope="col"><span class="sr">Official Safari version</span></th><th scope="col"><span class="sr">Known limits in Safari</span></th></tr></thead>
      <tbody>
        ${xs.map(compatRow).join('\n        ')}
      </tbody>
    </table>`, slugify(category))).join('\n')}
${ledger('Guides', `    <ul class="names">
      ${guideLinks(GUIDES).map(([name, href]) => `<li><a href="${href}">${esc(name)}</a></li>`).join('\n      ')}
    </ul>`, 'guides')}
${ledger('Not on the list?', `    <p>Viaduct isn't limited to these. It converts any extension from the Chrome Web Store, a <code>.zip</code>, a <code>.crx</code> or an unpacked folder, and Import from Chrome converts the ones you already have in Chrome, Brave, Edge, Arc and other Chromium browsers. With a license, each one can go to Safari on your iPhone or iPad too. <a href="/viaduct/">See how Viaduct works</a>.</p>`)}`, null, '/viaduct/assets/find.js?v=1');
}

// ── emit ──
let count = 0;
for (const x of EXTENSIONS) {
  const dir = path.join(__dirname, x.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), extensionPage(x));
  count++;
}
fs.mkdirSync(path.join(__dirname, GENERAL.slug), { recursive: true });
fs.writeFileSync(path.join(__dirname, GENERAL.slug, 'index.html'), generalPage());
fs.writeFileSync(path.join(__dirname, 'index.html'), hubPage());
for (const g of GUIDES) {
  const dir = path.join(ROOT, 'viaduct', 'guides', g.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), guidePage(g));
}

// Sitemap for the whole site, not just the viaduct section. This is the only
// generator that writes it, so anything added here by hand gets overwritten on
// the next run.
const LEGAL = ['privacy', 'terms', 'license', 'security'];
const urls = [
  `${SITE}/`,
  `${SITE}/about/`,
  `${SITE}/news/`,
  `${SITE}/spyglass/`,
  ...LEGAL.map((p) => `${SITE}/spyglass/${p}.html`),
  `${SITE}/viaduct/`,
  ...LEGAL.map((p) => `${SITE}/viaduct/${p}.html`),
  `${SITE}/lavaduct/`,
  ...LEGAL.map((p) => `${SITE}/lavaduct/${p}.html`),
  `${SITE}/lector/`,
  ...LEGAL.map((p) => `${SITE}/lector/${p}.html`),
  `${SITE}/lampblack/`,
  ...LEGAL.map((p) => `${SITE}/lampblack/${p}.html`),
  `${SITE}/viaduct/extensions/`,
  `${SITE}/viaduct/extensions/${GENERAL.slug}/`,
  ...EXTENSIONS.map((x) => `${SITE}/viaduct/extensions/${x.slug}/`),
  ...GUIDES.map((g) => `${SITE}/viaduct/guides/${g.slug}/`),
  // The command-line tools' pages; their docs come from assets/cli/build.mjs,
  // so list whatever it wrote last.
  ...['viaduct-cli', 'lavaduct-cli'].flatMap((dir) => [`${SITE}/${dir}/`, ...cliDocs(dir)]),
  // The other products' guides; assets/guides/build.mjs lists what it wrote.
  ...guideUrls(),
];

function guideUrls() {
  const file = path.join(ROOT, 'assets', 'guides', 'urls.json');
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
}

function cliDocs(dir) {
  const docs = path.join(ROOT, dir, 'docs');
  if (!fs.existsSync(docs)) return [];
  const pages = fs.readdirSync(docs).filter((page) => fs.existsSync(path.join(docs, page, 'index.html'))).sort();
  return [`${SITE}/${dir}/docs/`, ...pages.map((page) => `${SITE}/${dir}/docs/${page}/`)];
}

// The video pages carry Google's video tags, with the same title, thumbnail
// and file as their JSON-LD.
const VIDEO_PAGES = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'guides', 'videos.json'), 'utf8'));
const videoTags = (u) => {
  const v = VIDEO_PAGES[u];
  return v ? `<video:video><video:thumbnail_loc>${v.thumb}</video:thumbnail_loc><video:title>${esc(v.title)}</video:title><video:description>${esc(v.description)}</video:description><video:content_loc>${v.file}</video:content_loc><video:duration>${v.seconds}</video:duration><video:publication_date>${v.uploaded}</video:publication_date></video:video>` : '';
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${lastmod(u)}</lastmod>${videoTags(u)}</url>`).join('\n')}
</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);

// llms.txt (llmstxt.org): a Markdown index of the site for AI agents. Each
// app's line is its product page's meta description, so it says what the page
// says; the CLI docs point at the Markdown copies assets/cli/build.mjs writes.
const APPS = ['viaduct', 'lavaduct', 'lector', 'spyglass', 'lampblack', 'viaduct-cli', 'lavaduct-cli'];
const metaOf = (dir) => {
  const html = fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8');
  const title = /<title>([^<]*)<\/title>/.exec(html)[1].split(/ [–—|:·-] /)[0].trim();
  const description = /<meta name="description" content="([^"]*)"/.exec(html)[1];
  return { title, description };
};
function mdDocs(dir) {
  const docs = path.join(ROOT, dir, 'docs');
  if (!fs.existsSync(docs)) return [];
  return fs.readdirSync(docs).filter((f) => f.endsWith('.md')).sort((a, b) => (a === 'index.md' ? -1 : b === 'index.md' ? 1 : a.localeCompare(b))).map((f) => {
    const h1 = /^# (.+)$/m.exec(fs.readFileSync(path.join(docs, f), 'utf8'));
    const name = f === 'index.md' ? 'Overview' : (h1 ? h1[1].trim() : f.replace(/\.md$/, '').replace(/-/g, ' '));
    return `- [${name}](${SITE}/${dir}/docs/${f})`;
  });
}
const llms = `# Wodiom

> Wodiom makes small Mac apps and browser tools: Chrome extensions in Safari and Firefox, on-screen text capture and translation, Quick Look previews and dark app icons. Support: support@wodiom.com

## Apps

${APPS.map((dir) => {
  const { title, description } = metaOf(dir);
  const legal = fs.existsSync(path.join(ROOT, dir, 'privacy.html')) ? ` Privacy: ${SITE}/${dir}/privacy.html` : '';
  return `- [${title}](${SITE}/${dir}/): ${description}${legal}`;
}).join('\n')}

## Viaduct CLI docs

${mdDocs('viaduct-cli').join('\n')}

## Lavaduct CLI docs

${mdDocs('lavaduct-cli').join('\n')}

## Guides

- [How to use Chrome extensions in Safari](${SITE}/viaduct/extensions/${GENERAL.slug}/)
${GUIDES.map((g) => `- [${g.h1}](${SITE}/viaduct/guides/${g.slug}/): ${g.description}`).join('\n')}

## Optional

${EXTENSIONS.map((x) => `- [${x.h1 || `Run ${x.name} in Safari`}](${SITE}/viaduct/extensions/${x.slug}/)`).join('\n')}
${guideUrls().map((u) => `- ${u}`).join('\n')}
- [About Wodiom](${SITE}/about/)
- [Sitemap](${SITE}/sitemap.xml)
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms);

// apps.json: the cards the apps show under More from Wodiom in their settings,
// read from footer.js so a new app is entered once. The CLIs aren't apps, so
// they stay out. A cover's address carries a hash of the picture, since the apps
// keep a downloaded one for good. Shipped apps read these four keys: keep them.
const footer = fs.readFileSync(path.join(ROOT, 'assets', 'footer.js'), 'utf8');
const footerVar = (pattern) => new Function(`return ${pattern.exec(footer)[1]}`)();
const covers = footerVar(/var APPS = (\[[\s\S]*?\n  \]);/);
const products = footerVar(/var PRODUCTS = (\{[\s\S]*?\n  \});/);
const apps = covers
  .filter(({ name }) => !name.endsWith(' CLI'))
  .map(({ name, href, cover }) => {
    const hash = createHash('sha256').update(fs.readFileSync(path.join(ROOT, cover))).digest('hex').slice(0, 8);
    return { name, summary: products[name].tag.replace(/\.$/, ''), slug: href.replace(/\//g, ''), cover: `${cover}?v=${hash}` };
  });
fs.writeFileSync(path.join(ROOT, 'apps.json'), `${JSON.stringify({ apps }, null, 2)}\n`);

console.log(`${count} extension pages, ${GUIDES.length} topic guides, the general guide, the hub, sitemap.xml, llms.txt and apps.json written.`);
