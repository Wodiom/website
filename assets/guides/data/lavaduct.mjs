// Lavaduct guides and comparisons. Facts come from the product page
// (/lavaduct/), DESIGN.md, the app repo (Wodiom/Lavaduct-app) and the
// converter's wiki (Tested Extensions, Limitations and FAQ).
// Rendered by assets/guides/build.mjs.

const A = '/lavaduct/assets/';
const G = '/lavaduct/guides/';
const V = '/lavaduct/vs/';
const DOCS = '/lavaduct-cli/docs/';
const TESTED = `${DOCS}tested-extensions/`;

// Per-extension pages: "Use <Chrome extension> in Firefox". An extension gets a page only if
// (1) its developer publishes no Firefox version, checked on December 18, 2026 with the
// addons.mozilla.org API (/api/v5/addons/search/?q=<name>&app=firefox, and
// /api/v5/addons/addon/<slug>/ for listings named in the notes) plus the developer's own site, and
// (2) the converter's Tested Extensions page (lavaduct/lavaduct-cli/wiki/Tested-Extensions.md,
// rendered at /lavaduct-cli/docs/tested-extensions/) rates it Works from a run in release Firefox.
// Those runs used the converter the app ships (lavaduct-persist pins @wodiom/lavaduct 0.1.6, which
// has every fix named below). Store facts (developer, version, date) are from each Chrome Web Store
// listing, read December 18, 2026.
//
// Left out after the same checks:
// - Official Firefox version on addons.mozilla.org: GoFullPage, VisBug, WAVE, Image Downloader
//   (Pact Interactive, image-downloader@vdsabev), Workona, Web Scraper, ColorZilla, Cookie-Editor,
//   Immersive Translate, Augmented Steam, floccus, Raindrop.io, Refined GitHub, Surfingkeys,
//   Tab Session Manager, Turn Off the Lights, User-Agent Switcher and Manager, Authenticator,
//   Coupert, The Camelizer, Disconnect, Malwarebytes, Norton Safe Web, Avast, Wappalyzer, Vimium,
//   Privacy Badger, Stylus, SponsorBlock, Ghostery, AdGuard, AdBlock, Adblock Plus, DuckDuckGo,
//   Dark Reader, uBlock Origin (Lite). Zotero Connector and Requestly ship Firefox builds from
//   their own sites (zotero.org, requestly.com/downloads/firefox). McAfee WebAdvisor: its AMO slug
//   exists but isn't public and McAfee's Firefox route couldn't be confirmed, so no page.
// - WebRTC Leak Prevent (Works, no Firefox version): Firefox has the same setting as an add-on API
//   and plenty of native add-ons for it, so a page would only point elsewhere.
// - Known failures (MetaMask side panel, Enhancer for YouTube, Keepa, Magical, RetailMeNot,
//   StayFocusd) and anything rated only Loads or Open.
// - Google Translate and Claude in Chrome have their own guides above.
const CHECKED = '2026-12-18';
const STORE = (id) => `https://chromewebstore.google.com/detail/${id}`;
const AMO_SEARCH = (q) => `https://addons.mozilla.org/firefox/search/?q=${encodeURIComponent(q)}`;

const EXTENSIONS = [
  // Google Dictionary. Store: mgijmajocgfcbeboacabfgobmjgjcoja, "Google Dictionary (by Google)",
  // offered by dictionary-extension-dev, developer Google Ireland, 4.2.6, updated February 9, 2026.
  // AMO search "Google Dictionary" and "Google Dictionary by Google": 175 results, none by Google;
  // the closest name is Google Dictionary Utility V2 by Cinac Layan (86 users).
  // Evidence: Tested Extensions, 46-extension round, re-run November 2026 on Firefox 160: Works.
  // Fixes: Firefox Quirks D8 (Chrome-origin referer, f7b0a2b) and A2 (hoisted importScripts,
  // 10f7338, v0.1.4). Double-click lookup not driven.
  {
    key: 'google-dictionary', name: 'Google Dictionary', id: 'mgijmajocgfcbeboacabfgobmjgjcoja',
    title: 'Google Dictionary extension in Firefox: what works',
    description: 'Google makes its Dictionary extension for Chrome only. Lavaduct converts it for Firefox, where a lookup from its toolbar popup returned Google\'s definition.',
    h1: 'Using Google Dictionary (by Google) in Firefox',
    blurb: 'Google\'s word lookup. Its popup found definitions in Firefox 160.',
    answer: `<p>Google publishes Google Dictionary (by Google) in the Chrome Web Store only. On December 18, 2026, addons.mozilla.org had nothing from Google under that name, only small add-ons by other developers. Lavaduct converts Google's own extension for Firefox. In the converter's tests, version 4.2.6 looked up a word from its toolbar popup and showed Google's definition. The double-click bubble on pages uses the same lookup but wasn't tested.</p>`,
    facts: [
      ['Developer', 'Google (store name dictionary-extension-dev)'],
      ['Version checked', '4.2.6, updated February 9, 2026'],
      ['Firefox version from Google', 'None'],
      ['Tested in', 'Firefox 160, Works'],
    ],
    what: `<p>Its store listing promises three things: double-click a word on a page to see its definition in a small bubble, look up any word or phrase from the toolbar button, and, if you opt in, keep a history of the words you looked up that you can download as a CSV file. It has 18 dictionaries, from Arabic to Turkish, and translates foreign words into the language you choose.</p>`,
    firefox: `<p>A <a href="${AMO_SEARCH('Google Dictionary')}">search of addons.mozilla.org</a> for Google Dictionary returned 175 add-ons on December 18, 2026, none of them from Google. The closest name, Google Dictionary Utility V2 by Cinac Layan, had 86 users. Those are separate projects, so read a listing before installing one.</p>`,
    extra: {
      h: 'Why it needed two fixes',
      html: `<p>Google Dictionary broke in Firefox in two ways before the converter learned to handle them:</p>
<ul>
<li>Google's dictionary service only answers requests that name the extension's Chrome address. In Firefox the address starts with <code>moz-extension://</code>, so every lookup came back refused. The converter now sends the Chrome address in that header.</li>
<li>Its background loads a template library in a way Firefox doesn't run in add-on backgrounds, so every lookup said "No definition found". The converter now loads that file up front.</li>
</ul>
<p>The first fix needs the extension's Chrome ID, which comes with a store link or a .crx file. Convert it from either of those rather than from an unpacked folder.</p>`,
    },
    after: 'Click its toolbar button and look up a word.',
    tested: [
      ['Popup lookup', 'Looked up "serendipity": Google\'s service answered and the definition showed'],
      ['Double-click bubble on a page', 'Not tested. It goes through the same lookup code'],
      ['Options page', 'Renders. On first install it logs one error from its own settings migration'],
      ['Lookup history and CSV export', 'Not tested'],
    ],
    faq: [
      ['Is there an official Google Dictionary add-on for Firefox?', '<p>No. As of December 18, 2026, no add-on on addons.mozilla.org comes from Google under that name.</p>'],
      ['Why did lookups say "No definition found"?', '<p>That was the template library failing to load in Firefox, before the converter loaded it up front. A current Lavaduct includes that fix.</p>'],
    ],
    related: ['hypothesis-extension-firefox', 'language-reactor-firefox', 'google-translate-extension-firefox'],
  },

  // Language Reactor. Store: hoombieeljmmljlkjmnheibnpciblicm, offered by Dioco, 6.0.1, updated
  // October 20, 2026; listing: "runs on Google Chrome on desktop and laptop computers running
  // Windows and MacOS". languagereactor.com links only the Chrome Web Store. Staff post (Yana,
  // July 2 and 16, 2026) at forum.languagelearningwithnetflix.com/t/bug-loading-in-firefox/42008:
  // not supported in Firefox; the AMO "Language Reactor sacrosanctx" isn't theirs.
  // AMO: language-reactor-sacrosanctx by colonelmd, 5,869 users, 5.1.4, updated September 17, 2025,
  // guid hoombieeljmmljlkjmnheibnpciblicm@CWS_CRXInstaller (CRX Installer names installs
  // `${id}@CWS_CRXInstaller`, FoxRefire/ChromeXPIPorter background.js).
  // Evidence: Tested Extensions, overnight round, Firefox 160: Works on a TED talk on YouTube.
  {
    key: 'language-reactor', name: 'Language Reactor', id: 'hoombieeljmmljlkjmnheibnpciblicm',
    title: 'Language Reactor in Firefox: the official extension',
    description: 'Language Reactor has no Firefox add-on, and the one on addons.mozilla.org isn\'t official. Lavaduct converts the real one; dual subtitles worked on YouTube.',
    h1: 'Running Language Reactor in Firefox',
    blurb: 'Dual subtitles and a click dictionary. Tested on YouTube in Firefox 160.',
    answer: `<p>Language Reactor's team publishes its extension for Chrome only. In July 2026 its support staff said Firefox isn't supported, and that the add-on called Language Reactor sacrosanctx on addons.mozilla.org isn't theirs. Lavaduct converts the official Chrome extension. In the converter's tests, version 6.0.1 put dual subtitles on a YouTube talk, opened its dictionary on a clicked word and paused at the end of each sentence. Netflix wasn't tested.</p>`,
    facts: [
      ['Developer', 'Dioco (formerly Language Learning with Netflix)'],
      ['Version checked', '6.0.1, updated October 20, 2026'],
      ['Firefox version from Dioco', 'None'],
      ['Tested in', 'Firefox 160, Works on YouTube'],
    ],
    what: `<p>Language Reactor turns Netflix and YouTube into language lessons. It shows subtitles in two languages at once, opens a dictionary when you click a word, and adds playback controls such as auto-pause after each line. It can also import text, translate it and read it aloud. Its store listing says it runs on Chrome on Windows and Mac computers. The extension is free, and its optional Pro mode is a separate purchase.</p>`,
    firefox: `<p>Language Reactor's <a href="https://www.languagereactor.com/">own site</a> links only to the Chrome Web Store. When a Firefox user reported subtitles stuck loading, a staff member replied on the <a href="https://forum.languagelearningwithnetflix.com/t/bug-loading-in-firefox/42008">Language Reactor forum</a> that it "is not currently supported in Firefox".</p>
<p>A <a href="${AMO_SEARCH('Language Reactor')}">search of addons.mozilla.org</a> on December 18, 2026 found one listing with the name: Language Reactor sacrosanctx by colonelmd, version 5.1.4, last updated September 17, 2025, with 5,869 users. The same staff member said that one is "not our extension" and that they can't fix bugs in it. Its add-on ID is Language Reactor's Chrome ID followed by <code>@CWS_CRXInstaller</code>, the ID <a href="${V}crx-installer/">CRX Installer</a> gives the Chrome packages it installs, so it looks like an old copy of the Chrome extension uploaded under another account. The Chrome version is 6.0.1.</p>`,
    after: 'Open a YouTube video that has subtitles. Language Reactor adds its subtitles to the player and a list of them beside it.',
    tested: [
      ['Dual subtitles', 'Showed in the player and in the side list, on a TED talk on YouTube'],
      ['Click a word', 'Opened the dictionary'],
      ['Keyboard', '<kbd>D</kbd> and <kbd>A</kbd> stepped forward and back between subtitles'],
      ['Auto-pause', 'Stopped at the end of each sentence'],
      ['Sidebar', 'Empty, as in Chrome: version 6.0.1 never loads the file that fills it'],
      ['Netflix, sign-in and Pro mode', 'Not tested'],
    ],
    faq: [
      ['Is Language Reactor sacrosanctx the official add-on?', '<p>No. Language Reactor\'s staff said on their forum in July 2026 that it isn\'t theirs.</p>'],
      ['Does it work on Netflix in Firefox?', '<p>Unknown. The converter\'s tests ran it on YouTube only.</p>'],
      ['Will Language Reactor help if something breaks in Firefox?', '<p>Probably not. Its staff told Firefox users to use Chrome. Problems with the conversion itself go to Lavaduct.</p>'],
    ],
    related: ['google-dictionary-firefox', 'crx-installer', 'google-translate-extension-firefox'],
  },

  // Hypothesis. Store: bjfhmglciegochdpefhhlphglcehbmek, developer Annotation Unlimited PBC,
  // 1.1772.0.0, updated November 25, 2026 (tested 1.1769.0.0). web.hypothes.is/start/ (read
  // December 18, 2026): Chrome extension for Chromium browsers, "For Firefox or Safari" a bookmarklet.
  // AMO search "Hypothesis": 15 results, none by Hypothesis; Unofficial Hypothesis extension by
  // Diego de la Hera, 513 users, 1.470.0.2, updated October 31, 2020.
  // Evidence: Tested Extensions, overnight round, Firefox 160: Works on web pages, PDFs blocked;
  // Firefox Quirks D9 (own-ID selectors, aaea09f, v0.1.3); Limitations and FAQ #15 (pdf.js).
  {
    key: 'hypothesis', slug: 'hypothesis-extension-firefox', name: 'Hypothesis', id: 'bjfhmglciegochdpefhhlphglcehbmek',
    title: 'Hypothesis extension in Firefox: web pages yes, PDFs no',
    description: 'Hypothesis offers Firefox a bookmarklet, not its extension. Lavaduct converts the extension: annotations show on web pages, but not in Firefox\'s PDF viewer.',
    h1: 'Using the Hypothesis extension in Firefox',
    crumb: 'Hypothesis in Firefox',
    blurb: 'Web annotation. Works on web pages in Firefox, not on PDFs.',
    answer: `<p>Hypothesis makes its extension for Chrome and other Chromium browsers. For Firefox, its own start page offers a bookmarklet instead, and addons.mozilla.org has only an unofficial add-on last updated in 2020. Lavaduct converts the Chrome extension. In the converter's tests its badge counted a page's annotations, its sidebar opened and 30 highlights anchored in the page. It can't annotate a PDF open in Firefox's own viewer, because Firefox keeps every add-on out of that viewer.</p>`,
    facts: [
      ['Developer', 'Annotation Unlimited PBC (Hypothesis)'],
      ['Version checked', '1.1769.0.0 tested; 1.1772.0.0 in the store, updated November 25, 2026'],
      ['Firefox version from Hypothesis', 'None; a bookmarklet instead'],
      ['Tested in', 'Firefox 160, Works on web pages'],
    ],
    what: `<p>Hypothesis lets you highlight and annotate web pages, PDFs and EPUBs, as private notes or in public and group discussions. The extension adds a toolbar button whose badge shows how many annotations a page has, and a sidebar where you read and write them. A personal account is free; schools and companies pay for Hypothesis's Education and Enterprise plans.</p>`,
    firefox: `<p>Hypothesis's <a href="https://web.hypothes.is/start/">start page</a> sends Chrome, Brave, Vivaldi and Edge users to the Chrome Web Store. Under "For Firefox or Safari" it offers a bookmarklet: drag it to the bookmarks bar and click it on a page to load Hypothesis there. That's the free route, and Hypothesis supports it.</p>
<p>A <a href="${AMO_SEARCH('Hypothesis')}">search of addons.mozilla.org</a> on December 18, 2026 found no add-on from Hypothesis. The closest is the Unofficial Hypothesis extension by Diego de la Hera, version 1.470.0.2, last updated October 31, 2020, with 513 users.</p>`,
    extra: {
      h: 'PDFs in Firefox stay closed to it',
      html: `<p>Firefox opens PDFs in its built-in viewer, and no add-on may run scripts there, even one allowed on every site. In Chrome the Hypothesis extension swaps Chrome's viewer for its own. In Firefox that can't happen, so a converted Hypothesis leaves PDFs alone. The converter's <a href="${DOCS}limitations-and-faq/">limitations page</a> lists it.</p>
<p>One fix was needed for web pages. Hypothesis looks itself up in the page by its extension ID, and the characters in a Firefox add-on ID broke that lookup, so the sidebar never appeared. The converter now retries those lookups.</p>`,
    },
    after: 'Open a page and click the Hypothesis button. The sidebar opens with the page\'s public annotations; sign in to write your own.',
    tested: [
      ['Annotation count badge', '132 on web.hypothes.is'],
      ['Sidebar', 'The toolbar button opened it in the page'],
      ['Highlights', '30 anchored in the page text'],
      ['PDF in Firefox\'s viewer', 'Blocked: Firefox lets no add-on in'],
      ['Signing in and writing annotations', 'Not tested'],
    ],
    faq: [
      ['Does Hypothesis have a Firefox add-on?', '<p>Not from Hypothesis. Its start page offers Firefox users a bookmarklet, and the add-on on addons.mozilla.org is unofficial and hasn\'t been updated since 2020.</p>'],
      ['Can the converted extension annotate PDFs?', '<p>Not PDFs open in Firefox\'s built-in viewer. Web pages work.</p>'],
      ['Do my annotations carry over from Chrome?', '<p>They live in your Hypothesis account, not in the browser, so signing in brings them back.</p>'],
    ],
    related: ['google-dictionary-firefox', 'opendyslexic-extension-firefox', 'install-chrome-extensions-in-firefox'],
  },

  // OpenDyslexic. Store: cdnapgfjopgaggbmfgbiinmmbdcglnam, "OpenDyslexic for Chrome", maintained by
  // Robert James Gabriel, 2026.7.29, updated July 30, 2026 (the version tested). README of
  // github.com/OpenDyslexic/extension links addons.mozilla.org/firefox/addon/opendyslexic-for-firefox/;
  // the AMO API answers that slug with 401 (not public), is_disabled_by_developer/mozilla false.
  // Issue #75 (opened August 10, 2024): maintainer August 11, 2024 "They are just reviewing it again
  // and should be up again soon", April 13, 2026 "Just waiting on it to be approved."
  // AMO search "OpenDyslexic": top match OpenDyslexic Font Override by LV, 238 users.
  // Firefox fonts route: AbilityNet "How to change the fonts in Firefox for macOS 26 Tahoe"
  // (November 2025) and Firefox Help's accessibility article; font download via opendyslexic.org.
  // Evidence: Tested Extensions, 2026-11-14 round, Firefox 160: Works.
  {
    key: 'opendyslexic', slug: 'opendyslexic-extension-firefox', name: 'OpenDyslexic', id: 'cdnapgfjopgaggbmfgbiinmmbdcglnam',
    title: 'OpenDyslexic extension for Firefox: where it went',
    description: 'The OpenDyslexic extension\'s Firefox listing has been offline since 2024. Set the font in Firefox yourself, or convert the Chrome version with Lavaduct.',
    h1: 'Getting the OpenDyslexic extension in Firefox',
    crumb: 'OpenDyslexic in Firefox',
    blurb: 'Dyslexia font for every page. Firefox listing offline; tested in Firefox 160.',
    answer: `<p>The official OpenDyslexic extension has been missing from addons.mozilla.org since August 2024. Its maintainer said in April 2026 that it was waiting for Mozilla's approval, and on December 18, 2026 the listing still wasn't public. Firefox can show every page in OpenDyslexic without an add-on once the font is installed on your computer. If you want the extension itself, Lavaduct converts the Chrome version; in the converter's tests its popup switch set a page in OpenDyslexic.</p>`,
    facts: [
      ['Maintainer', 'Robert James Gabriel, for the OpenDyslexic project'],
      ['Version checked', '2026.7.29, updated July 30, 2026'],
      ['Firefox version', 'Listing not public since August 2024'],
      ['Tested in', 'Firefox 160, Works'],
    ],
    what: `<p>OpenDyslexic is a free, open-source typeface with heavier letter bottoms, meant to keep letters from seeming to flip or swap for readers with dyslexia. The extension replaces the fonts on every web page with it, and you switch it on and off from its toolbar popup.</p>`,
    firefox: `<p>The extension's <a href="https://github.com/OpenDyslexic/extension">GitHub page</a> still links to a Firefox listing, but on December 18, 2026 addons.mozilla.org's API answered that address only to a signed-in owner, which is what it does for a listing that isn't public. It isn't marked as disabled by the developer or by Mozilla. In the <a href="https://github.com/OpenDyslexic/extension/issues/75">GitHub issue</a> about it, opened in August 2024, the maintainer wrote that Mozilla was "reviewing it again" and, in April 2026, "Just waiting on it to be approved."</p>
<p>A <a href="${AMO_SEARCH('OpenDyslexic')}">search for OpenDyslexic</a> finds OpenDyslexic Font Override, a small add-on by another developer with 238 users.</p>`,
    extra: {
      h: 'Set the font in Firefox without an add-on',
      html: `<p>Firefox can force your own fonts on every page:</p>
<ol>
<li>Download OpenDyslexic from <a href="https://opendyslexic.org/">opendyslexic.org</a> and install the font files on your computer.</li>
<li>Open Firefox Settings. Under Language and Appearance, click Advanced next to Fonts.</li>
<li>Choose OpenDyslexic for Serif and for Sans-serif.</li>
<li>Untick "Allow pages to choose their own fonts, instead of your selections above" and click OK.</li>
</ol>
<p>It's free and needs no extension, but it's all or nothing. Turning it off means going back into Settings, and pages that draw their icons with their own font can show broken symbols. The extension puts an on and off switch in its popup.</p>`,
    },
    after: 'Open any page, click the OpenDyslexic button and switch it on. The page redraws in OpenDyslexic.',
    tested: [
      ['Popup switch', 'Turning it on set the page in OpenDyslexic'],
      ['Other formatting options', 'Not tested'],
    ],
    faq: [
      ['Is the OpenDyslexic Firefox add-on coming back?', '<p>Its maintainer said in April 2026 that it was waiting on Mozilla\'s approval. On December 18, 2026 it still wasn\'t public.</p>'],
      ['Can Firefox use OpenDyslexic without any add-on?', '<p>Yes. Install the font, pick it in Firefox\'s advanced font settings and stop pages from choosing their own fonts.</p>'],
    ],
    related: ['high-contrast-extension-firefox', 'hypothesis-extension-firefox', 'install-chrome-extensions-in-firefox'],
  },

  // High Contrast. Store: djcfdncoelnlbldjfhinnjlhdjlikmph, offered by chrome-a11y-extensions,
  // developer Google Ireland, 1.0.0, updated December 8, 2025. AMO search "High Contrast": 977
  // results, none by Google (themes, and High Contrast Toggle by Eitan Isaacson, 116 users, "A quick
  // toggle button for browser high contrast mode"). Firefox's own setting: Firefox Source Docs,
  // "Colors and High Contrast Mode" (Website contrast, Override colors, Manage colors, read
  // December 18, 2026). Evidence: Tested Extensions, 2026-11-14 round, Firefox 160: Works.
  {
    key: 'high-contrast', slug: 'high-contrast-extension-firefox', name: 'High Contrast', id: 'djcfdncoelnlbldjfhinnjlhdjlikmph',
    title: 'Google\'s High Contrast extension in Firefox',
    description: 'Google\'s High Contrast is Chrome-only. Firefox has its own color override, which works differently. How the two compare, and converting the extension.',
    h1: 'Using Google\'s High Contrast extension in Firefox',
    crumb: 'High Contrast in Firefox',
    blurb: 'Google\'s inverting color filter. Tested in Firefox 160.',
    answer: `<p>Google's High Contrast extension is for Chrome only, and addons.mozilla.org has no version from Google. Firefox has its own Override colors setting, which swaps a page's colors for ones you choose. High Contrast works differently: it runs the page through a filter, inverted by default. Lavaduct converts it for Firefox; in the converter's tests it inverted a page.</p>`,
    facts: [
      ['Developer', 'Google (store name chrome-a11y-extensions)'],
      ['Version checked', '1.0.0, updated December 8, 2025'],
      ['Firefox version from Google', 'None'],
      ['Tested in', 'Firefox 160, Works'],
    ],
    what: `<p>High Contrast puts a filter over pages to make text easier to read. Right after you install it, every page is inverted, so white backgrounds turn black. You can pick other high-contrast filters, toggle it from the toolbar button or a keyboard shortcut, and set it per site. Its listing says the filters invert almost everything except photos.</p>`,
    firefox: `<p>A <a href="${AMO_SEARCH('High Contrast')}">search of addons.mozilla.org</a> for High Contrast returned 977 results on December 18, 2026, none from Google. Most of the top results are themes, which change Firefox's own toolbars rather than web pages. High Contrast Toggle by Eitan Isaacson, with 116 users, is a button for Firefox's built-in contrast mode.</p>`,
    extra: {
      h: 'Firefox\'s own color override',
      html: `<p>Type "contrast" into the search box in Firefox Settings to find Override colors. Choose Custom, then Manage colors to set the background, text and link colors every page must use. Automatic follows your system's high contrast setting instead.</p>`,
      table: {
        head: ['', 'Firefox Override colors', 'High Contrast extension'],
        rows: [
          ['How pages change', 'Their colors are replaced by the ones you set', 'A filter over the page, inverted by default'],
          ['Choices', 'Your own background, text and link colors', 'A set of high-contrast filters, per site'],
          ['Switching', 'In Settings', 'Toolbar button or keyboard shortcut'],
        ],
        note: 'Firefox\'s setting as described in the Firefox Source Docs page <a href="https://firefox-source-docs.mozilla.org/accessible/ColorsAndHighContrastMode.html">Colors and High Contrast Mode</a>; the extension\'s from its Chrome Web Store listing.',
      },
    },
    after: 'Pages turn inverted right away. Click the High Contrast button to switch it off, or to set it per site.',
    tested: [
      ['Default filter', 'Inverted a page'],
      ['Other filters, per-site settings, shortcut', 'Not tested'],
    ],
    faq: [
      ['Does Firefox have a high contrast mode?', '<p>Yes. Override colors in Settings forces colors you choose on every page, or follows your system\'s high contrast setting.</p>'],
      ['Is there a Google High Contrast add-on for Firefox?', '<p>No. As of December 18, 2026, addons.mozilla.org has no High Contrast add-on from Google.</p>'],
    ],
    related: ['opendyslexic-extension-firefox', 'google-dictionary-firefox', 'install-chrome-extensions-in-firefox'],
  },
];

function extensionPage(e) {
  const n = e.name;
  return {
    slug: e.slug || `${e.key}-firefox`,
    title: e.title,
    description: e.description,
    h1: e.h1,
    crumb: e.crumb || `${n} in Firefox`,
    blurb: e.blurb,
    updated: CHECKED,
    answer: e.answer,
    sections: [
      {
        h: `What ${n} does`,
        html: e.what,
        table: {
          head: ['', n],
          rows: [['Chrome Web Store ID', `<a href="${STORE(e.id)}"><code>${e.id}</code></a>`], ...e.facts],
        },
      },
      { h: 'Is there a Firefox version?', html: e.firefox },
      ...(e.extra ? [e.extra] : []),
      {
        h: `Installing ${n} with Lavaduct`,
        html: `<ol>
<li>Open <a href="${STORE(e.id)}">${n}'s Chrome Web Store page</a> in Firefox and click Add to Firefox, if you've switched that button on in Lavaduct's Settings. Otherwise paste the page's address into Lavaduct's window and press Convert &amp; Install.</li>
<li>${e.after}</li>
</ol>`,
      },
      {
        h: 'What the tests covered',
        html: `<p>These runs used Lavaduct's converter, the one the app runs underneath, with ${n} converted from the Chrome Web Store and loaded into release Firefox 160 on macOS.</p>`,
        table: {
          head: ['What', 'Result'],
          rows: e.tested,
          note: `Full row on the converter's <a href="${TESTED}">Tested extensions</a> page.`,
        },
      },
    ],
    faq: [
      ...e.faq,
      ['What does Lavaduct cost?', '<p>The free plan converts 2 extensions and removes them after 7 days. A license is $19 once and keeps them, with weekly updates from the Chrome Web Store. Lavaduct runs on Windows 10 or later, Linux on x86-64 or macOS 13 or later, with Firefox 153 or later.</p>'],
    ],
    related: e.related,
  };
}

export default {
  dir: '/lavaduct/',
  name: 'Lavaduct',
  cli: false,
  theme: { canvas: '#0F0907', surface: '#170F0C', elevated: '#1E1612', card: '#251B16', ink: '#F7EEE8', body: '#B7A79E', mute: '#94857C', accent: '#EF7A3B', onAccent: '#1F0A05' },
  mark: { src: A + 'lavaduct-mark.png', w: 25, h: 24 },
  icon: A + 'lavaduct-appicon-dark-320.png',
  og: A + 'lavaduct-og.jpg',
  ogAlt: 'The Lavaduct poster: Chrome extensions, in Firefox, written inside the opening of an orange arch',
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

  videos: [
    {
      slug: 'install-chrome-extension-in-firefox',
      title: 'Video: Install a Chrome Extension in Firefox',
      h1: 'Installing a Chrome extension in Firefox',
      description: 'Watch Google Translate go from a Chrome Web Store link into Firefox: paste the link into Lavaduct, press Convert & Install, and it reads Installed in Firefox.',
      html: `<p>A Chrome Web Store link for Google Translate is pasted into Lavaduct's window. Convert &amp; Install downloads the extension, converts it and adds it to Firefox, and the card then reads Installed in Firefox.</p>
<p><a href="/lavaduct/guides/install-chrome-extensions-in-firefox/">The written guide</a> has the steps, and there's a page on <a href="/lavaduct/guides/google-translate-extension-firefox/">what Google Translate can do in Firefox</a>.</p>`,
      file: A + 'lavaduct-convert.mp4', thumb: A + 'lavaduct-convert-thumb.jpg', w: 1080, h: 1360, seconds: 13,
      uploaded: '2026-11-30T12:40:13+02:00',
    },
  ],

  hub: {
    title: 'Lavaduct guides: Chrome extensions in Firefox',
    description: 'How Firefox handles Chrome extensions, temporary add-ons and CRX files, guides for Chrome-only extensions, and how Lavaduct compares with other converters.',
    h1: 'Chrome extensions in Firefox',
    intro: 'Guides to getting Chrome extensions into Firefox, from the routes Firefox already has to the cases where you need a converter. Each one starts with what you can do for free.',
    appsHeading: 'Chrome-only extensions in Firefox',
  },

  guides: [
    // ───────────────────────────────────────────── G1 pillar
    {
      slug: 'install-chrome-extensions-in-firefox',
      title: 'Can Firefox run Chrome extensions? How to install one',
      description: 'Firefox can\'t install from the Chrome Web Store directly. Check addons.mozilla.org first, test with about:debugging, or convert the extension with Lavaduct.',
      h1: 'How to install Chrome extensions in Firefox',
      crumb: 'Install Chrome extensions in Firefox',
      updated: '2026-12-03',
      answer: `<p>Firefox can't install anything from the Chrome Web Store directly. Start on addons.mozilla.org: many extensions publish their own Firefox version, and that is the best option when it exists. When there isn't one, you can load the Chrome package as a temporary add-on in <code>about:debugging</code>, which lasts until Firefox restarts, or convert it with Lavaduct, which keeps it installed in release Firefox.</p>`,
      media: { src: A + 'lavaduct-convert-poster.webp', video: A + 'lavaduct-convert.mp4', w: 1080, h: 1360, alt: 'Screen recording of Lavaduct: a Chrome Web Store link for Google Translate is pasted into the window, Convert and Install is pressed, and the card reads Installed in Firefox.', caption: 'Lavaduct converting Google Translate from a pasted store link. <a href="/lavaduct/videos/install-chrome-extension-in-firefox/">Watch the video</a>' },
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
          html: `<p>Lavaduct rewrites the manifest and adds a small layer for the Chrome APIs Firefox lacks. A side panel opens in Firefox's sidebar. A service worker background becomes an event page. Offscreen pages run in a hidden frame, and Google sign-in through <code>getAuthToken</code> goes through Firefox's own sign-in window.</p>
<p>It handles Manifest V2 and V3. When an extension needs something Firefox can't do, the conversion stops and says why.</p>`,
        },
        {
          h: 'What it needs and costs',
          html: `<p>Firefox 153 or later, plus Windows 10 or later, Linux (AppImage or .deb), or macOS 13 or later. The free plan converts 2 extensions, and Lavaduct removes those after 7 days. Lavaduct Pro is $19 once: unlimited conversions, extensions that stay, weekly updates from the Chrome Web Store, and use on 3 computers. Details are on the <a href="/lavaduct/#pricing">Lavaduct page</a>.</p>`,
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
      updated: '2026-12-03',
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
<p>The button is quicker for a list. You stay in Firefox, the button turns into a progress bar while Lavaduct works, and it opens Lavaduct if Lavaduct isn't running. Each install counts as one conversion. The free plan covers 2 and removes them after 7 days, so a longer list needs Lavaduct Pro, $19 once.</p>`,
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
<p>For your own add-on that's the proper route. For someone else's Chrome extension it often isn't. You upload their code under your account, so only submit what you're allowed to redistribute. Unlisted add-ons stay under <a href="https://extensionworkshop.com/documentation/publish/add-on-policies/">Mozilla's add-on policies</a> and can be reviewed and disabled later. Those policies require the source of any minified or machine-generated code, which most Chrome Web Store extensions contain and only their developer has.</p>`,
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
<li>It reads the public key from the CRX header, so Lavaduct knows the extension's Chrome ID, and websites and desktop apps that recognize the extension by it keep working. A plain .zip may not carry the key.</li>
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
          html: `<p>The tests come from Lavaduct's converter, whose source is published, loaded as a temporary add-on in release Firefox 160 on macOS. Google Translate 2.0.18 installed and stayed enabled, its real popup rendered, and its background ran without errors. One fix was needed first: its manifest gives the author as an object, which Firefox refuses, so the converter rewrites it.</p>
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
          html: `<p>These runs used the converter that Lavaduct runs underneath, with the add-on loaded as a temporary add-on over Firefox's developer tools connection, on macOS. The Lavaduct app loads your kept add-ons through that same connection. The runs didn't go through the app's keep-after-restart path, or through Windows and Linux.</p>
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

  apps: EXTENSIONS.map(extensionPage),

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
              ['Source', 'Open source, MPL-2.0', 'Source-available under PolyForm Shield (app and converter)'],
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
          html: `<p>Add-ons Foxified signed under your Mozilla account years ago are ordinary signed add-ons, and they stay until you remove them or Mozilla disables them. They're also frozen at the version you converted. For anything new, paste the store link into Lavaduct or use its Add to Firefox button. Even if Foxified's signing route still ran, Mozilla's policies ask for the source of any minified code, which most store extensions contain.</p>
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
              ['Chrome API gaps', 'Offscreen polyfill', 'Side panel, offscreen, Google sign-in, page messaging, native apps'],
              ['How add-ons stay', 'Installed unsigned, kept by browsers that allow it', 'Reloaded by the agent at each Firefox start'],
              ['Price', 'Free', 'Free for 2 conversions (removed after 7 days), then $19 once'],
              ['License', 'AGPL-3.0', 'Source-available under PolyForm Shield (app and converter)'],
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
<p>It also covers more of what Chrome extensions expect. Side panels open in Firefox's sidebar, and Google sign-in through <code>getAuthToken</code> gets a sign-in window. Its converter keeps a public list of <a href="${DOCS}tested-extensions/">tested extensions</a>, and when an extension can't work in Firefox, the conversion stops and says why.</p>`,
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
