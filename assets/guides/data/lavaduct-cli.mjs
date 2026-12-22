// Guides and comparison pages for Lavaduct CLI (/lavaduct-cli/).
// Facts come from viaduct/lavaduct (README.md, wiki/, src/cli.ts), the product page,
// MDN and Extension Workshop. Rebuild with: node assets/guides/build.mjs

const UPDATED = '2026-12-01';

export default {
  dir: '/lavaduct-cli/',
  name: 'Lavaduct CLI',
  brand: 'Lavaduct',
  cli: true,
  theme: { canvas: '#0F0907', surface: '#170F0C', elevated: '#1E1612', card: '#251B16', ink: '#F7EEE8', body: '#B7A79E', mute: '#94857C', accent: '#EF7A3B', onAccent: '#1F0A05' },
  mark: { src: '/lavaduct/assets/lavaduct-mark.png', w: 25, h: 24 },
  icon: '/lavaduct/assets/lavaduct-appicon-dark-320.png',
  og: '/lavaduct-cli/assets/lavaduct-cli-og.jpg',
  ogAlt: 'A diff on warm paper: .crx struck out on a Chrome line, .xpi added in orange on a Firefox line, above the words Port your Chrome extension to Firefox',
  primary: { label: 'Start using', href: '/lavaduct-cli/docs/' },
  secondary: { label: 'GitHub', href: 'https://github.com/Wodiom/Lavaduct' },
  pitch: 'A command-line tool that converts a Chrome extension into a Firefox add-on, lists what Firefox handles differently, and installs it. Runs on macOS, Windows and Linux with Node.js 22.13 or newer.',
  footerLinks: [
    ['Guides', '/lavaduct-cli/guides/'],
    ['Docs', '/lavaduct-cli/docs/'],
    ['GitHub', 'https://github.com/Wodiom/Lavaduct'],
    ['npm', 'https://www.npmjs.com/package/@wodiom/lavaduct'],
    ['Lavaduct app', '/lavaduct/'],
    ['Security', '/lavaduct/security.html'],
  ],

  hub: {
    title: 'Chrome to Firefox extension porting guides',
    description: 'Guides for moving a Chrome MV3 extension to Firefox: the manifest, the background event page, signing on AMO, and how Lavaduct CLI compares to chrome2moz.',
    h1: 'Porting Chrome extensions to Firefox',
    intro: 'What changes when a Manifest V3 extension built for Chrome has to run in Firefox, how to do each step with Mozilla\'s own tools, and where Lavaduct CLI does it for you.',
  },

  guides: [
    // P1: pillar
    {
      slug: 'port-chrome-extension-to-firefox',
      title: 'How to port a Chrome extension to Firefox (MV3)',
      description: 'Port a Manifest V3 Chrome extension to Firefox: the manual steps with about:debugging and web-ext, the APIs that break, and where a converter saves time.',
      h1: 'How to port a Chrome extension to Firefox',
      crumb: 'Port a Chrome extension to Firefox',
      published: UPDATED,
      updated: '2026-12-22',
      answer: `<p>Firefox runs most Manifest V3 extension code as it is, including calls on the <code>chrome.*</code> namespace. A port is mostly manifest work: give the add-on a Gecko ID, give the background a <code>scripts</code> list next to the service worker, and drop the keys and permissions Firefox doesn't know. Test it in <code>about:debugging</code>, then have it signed on addons.mozilla.org (AMO) so it stays installed.</p><p>Every step can be done by hand with free Mozilla tools. Lavaduct CLI automates the rewrite, shims several Chrome APIs Firefox lacks, and installs the result.</p>`,
      sections: [
        {
          h: 'Step 1: load it unchanged and read the errors',
          html: `<p>Start by letting Firefox tell you what's wrong. Unpack the extension into a folder, open <code>about:debugging#/runtime/this-firefox</code>, click <strong>Load Temporary Add-on</strong> and choose its <code>manifest.json</code>. A Chrome MV3 manifest that only has <code>background.service_worker</code> is refused on the spot with "background.service_worker is currently disabled. Add background.scripts."</p>
<p>Mozilla's <a href="https://github.com/mozilla/web-ext">web-ext</a> does the same from a terminal and adds a linter built on addons-linter, the validator AMO runs on uploads:</p>
<pre><code>npm install -g web-ext
web-ext lint --source-dir ./my-extension
web-ext run --source-dir ./my-extension</code></pre>
<p><code>web-ext run</code> opens a fresh Firefox profile with the add-on loaded and reloads it when files change. Mozilla's old standalone Extension Compatibility Tester is retired, so the linter and AMO's upload validation are the checks left.</p>`,
        },
        {
          h: 'Step 2: fix the manifest',
          html: `<ol>
<li><strong>Add a Gecko ID.</strong> Firefox identifies an add-on by <code>browser_specific_settings.gecko.id</code>, and AMO requires one in any MV3 manifest you submit. Use an email-style ID you control.</li>
<li><strong>Give the background a <code>scripts</code> list.</strong> List the same file under both keys and each browser takes the one it supports.</li>
<li><strong>Remove Chrome-only keys.</strong> <code>key</code>, <code>update_url</code> and <code>minimum_chrome_version</code> mean nothing to Firefox; <code>strict_min_version</code> replaces the last one.</li>
<li><strong>Sort the permissions.</strong> Firefox has no <code>offscreen</code>, <code>sidePanel</code>, <code>debugger</code> or <code>favicon</code> permission. It grants <code>contextMenus</code>, <code>storage</code> and <code>alarms</code> at install and ignores them in <code>optional_permissions</code>.</li>
</ol>
<pre><code>"background": {
  "scripts": ["background.js"],
  "service_worker": "background.js"
},
"browser_specific_settings": {
  "gecko": {
    "id": "my-extension@example.com",
    "strict_min_version": "121.0"
  }
}</code></pre>
<p>121 is the first Firefox that starts the background when both keys are present. The <a href="/lavaduct-cli/guides/firefox-background-service-worker/">background service worker guide</a> covers the worker code that still breaks after this change.</p>`,
        },
        {
          h: 'Step 3: find the Chrome-only APIs',
          html: `<p>Firefox accepts <code>chrome.*</code> calls with callbacks or promises, so there's no need to rename anything to <code>browser.*</code>. What fails are APIs Chrome has and Firefox doesn't. Search your source for these first:</p>
<ul>
<li><code>chrome.offscreen</code>: no equivalent. Firefox's background is a page with a DOM, so offscreen work can often move into it.</li>
<li><code>chrome.sidePanel</code>: Firefox has <code>sidebar_action</code>, one sidebar per window, opened only from a user action.</li>
<li><code>chrome.identity.getAuthToken</code>: Firefox offers <code>launchWebAuthFlow</code> and <code>getRedirectURL</code> only.</li>
<li><code>chrome.tabCapture</code>, <code>chrome.desktopCapture</code>, <code>notifications.onButtonClicked</code> and <code>declarativeNetRequest.getMatchedRules</code>: missing, with nothing to substitute inside the add-on.</li>
</ul>
<p>The <a href="/lavaduct-cli/guides/firefox-manifest-v3-differences/">Firefox MV3 differences table</a> goes through the rest, from network rules to messaging.</p>`,
        },
        {
          h: 'Step 4: make the install permanent',
          html: `<p>A temporary add-on is gone when Firefox quits. Release and Beta Firefox install only add-ons Mozilla has signed, and AMO signs them at no cost, listed or unlisted. Nightly, Developer Edition and ESR can switch the signature check off. <a href="/lavaduct-cli/guides/sign-firefox-extension/">How to sign a Firefox extension</a> has both routes with commands.</p>`,
        },
        {
          h: 'Where Lavaduct CLI fits',
          html: `<p>Doing it by hand works for one extension whose source you wrote. It gets slow when the code is a minified store build, when the extension isn't yours, or when you want the check to run in CI. Lavaduct CLI runs steps 1 to 4 as one command and takes a <code>.zip</code>, <code>.crx</code>, <code>.xpi</code>, an unpacked folder or a Chrome Web Store link:</p>
<pre><code>npm install -g @wodiom/lavaduct
lavaduct ./my-extension.zip --analyze
lavaduct ./my-extension.zip --install</code></pre>
<p><code>--analyze</code> converts nothing. It rates each finding as an error, a warning or info, tags the ones the conversion handles with <code>[auto-fixed]</code> or <code>[shimmed]</code>, and previews the manifest changes. Run on Dark Reader's store package, it reported 6 warnings and 4 info notes, 6 of them auto-fixed, and nothing blocking. A real conversion writes <code>./&lt;Name&gt;_Firefox/</code> holding the <code>.xpi</code>, the staged folder and <code>CONVERSION_REPORT.md</code>.</p>
<p>Past the manifest, a runtime shim stands in for <code>chrome.sidePanel</code> and for <code>chrome.offscreen</code> (as a hidden frame in the background page). It can't invent what Firefox lacks entirely, such as tab capture or WebUSB; the analyzer names those before you convert. In CI, <code>--analyze --strict</code> exits 1 on any warning the conversion doesn't fix, and <code>--analyze --json</code> prints one machine-readable object.</p>`,
          media: { src: '/lavaduct-cli/docs/_diagrams/16be8114bec1.svg', w: 1643, h: 210, alt: 'Flowchart of a Lavaduct run: extract and stage, analyze, transform the manifest, add the shim and bridges, pack the .xpi, then sign through AMO, install unsigned, or load temporarily.', caption: 'One run, from the Chrome package to an add-on in Firefox.' },
        },
        {
          h: 'Starting a new extension instead',
          html: `<p>If you haven't written the extension yet, a cross-browser framework such as WXT or Extension.js builds for Chrome and Firefox from one source tree. That suits code you own and can restructure. A converter suits a package that already exists.</p>`,
        },
      ],
      faq: [
        ['Do I have to change chrome.* calls to browser.* for Firefox?', '<p>No. Firefox supports the <code>chrome.*</code> namespace with callbacks and promises. Mozilla\'s webextension-polyfill solves the opposite problem, <code>browser.*</code> in older Chrome, and a Firefox port doesn\'t need it.</p>'],
        ['Is there a tool that checks whether a Chrome extension works in Firefox?', '<p><code>web-ext lint</code> and AMO\'s upload validation check the package. Neither tells you which Chrome APIs your code calls that Firefox lacks. <code>lavaduct --analyze</code> scans the code for that, using MDN\'s browser compatibility data, and shows the file and line of each call.</p>'],
        ['Can I port a Manifest V2 Chrome extension?', '<p>Yes. Firefox still runs MV2 add-ons, and Lavaduct leaves an MV2 background page as it is while fixing the rest of the manifest.</p>'],
        ['Will the ported add-on run on Firefox for Android?', '<p>Only if its manifest has <code>browser_specific_settings.gecko_android</code>. <code>lavaduct --platforms android</code> writes that key, but Lavaduct installs into desktop Firefox only.</p>'],
      ],
      related: ['firefox-manifest-v3-differences', 'firefox-background-service-worker', 'sign-firefox-extension', 'chrome2moz'],
    },

    // P2: reference table
    {
      slug: 'firefox-manifest-v3-differences',
      title: 'Firefox MV3 vs Chrome MV3, key by key',
      description: 'Event pages instead of service workers, blocking webRequest, a 30,000 rule limit and no offscreen or side panel API: how Firefox reads Manifest V3 differently.',
      h1: 'Where Firefox Manifest V3 differs from Chrome',
      crumb: 'Firefox MV3 differences',
      updated: UPDATED,
      answer: `<p>Both browsers ship Manifest V3, but Firefox reads it differently. The background runs as an event page rather than a service worker, blocking <code>webRequest</code> is still allowed, every add-on needs a Gecko ID, and there is no <code>offscreen</code>, <code>sidePanel</code> or <code>getAuthToken</code>. The <code>chrome.*</code> namespace works in both, so the gaps sit in the manifest and a short list of APIs.</p>`,
      sections: [
        {
          h: 'The differences, row by row',
          html: `<p>The last column says what Lavaduct CLI changes during a conversion, so you can see which rows need your attention and which a tool can absorb.</p>`,
          table: {
            head: ['Area', 'Chrome MV3', 'Firefox MV3', 'What Lavaduct does'],
            rows: [
              ['Background', '<code>background.service_worker</code>', 'Event page from <code>background.scripts</code>; a manifest with only <code>service_worker</code> is refused', 'Rewrites it to <code>scripts</code>, loads literal <code>importScripts</code> targets first, keeps <code>"type": "module"</code>'],
              ['Add-on ID', 'Derived from the packing <code>key</code>', '<code>browser_specific_settings.gecko.id</code>, required for MV3 submissions to AMO', 'Derives one from the Chrome ID and a per-user salt, or uses <code>--addon-id</code>'],
              ['Minimum version', '<code>minimum_chrome_version</code>', '<code>gecko.strict_min_version</code>', 'Removes the Chrome key, writes the current Firefox ESR or <code>--min-firefox</code>'],
              ['Blocking <code>webRequest</code>', 'Only for policy-installed extensions', 'Allowed; listeners need <code>webRequestBlocking</code>', 'Adds <code>webRequestBlocking</code> when an MV3 add-on asks for <code>webRequest</code>'],
              ['Static DNR rules', '30,000 per extension, plus up to 300,000 more from a shared pool', '30,000 per add-on, 20 enabled rulesets, 1,000 regex rules', 'Raises <code>extensions.dnr.guaranteed_minimum_static_rules</code> to 330,000 in the profile when the rulesets need it'],
              ['DNR conditions', 'Response headers, top domains, RE2 regex', 'Not supported; <code>data:</code> redirects refused', 'Drops rules Firefox can\'t evaluate, with a warning; turns <code>data:</code> redirects into packaged files'],
              ['Offscreen documents', '<code>chrome.offscreen</code>', 'None', 'Hidden frame in the background page'],
              ['Side panel', '<code>side_panel</code>, <code>chrome.sidePanel</code>', '<code>sidebar_action</code>: one per window, opened from a user action', 'Maps <code>side_panel</code> to the sidebar and shims <code>chrome.sidePanel</code>'],
              ['OAuth', '<code>identity.getAuthToken</code>', '<code>launchWebAuthFlow</code> and <code>getRedirectURL</code> only', 'Shims <code>getAuthToken</code> on <code>launchWebAuthFlow</code>; Google refuses that redirect for the OAuth clients Chrome extensions ship'],
              ['Pages messaging the add-on', '<code>externally_connectable</code>', 'Doesn\'t exist', 'Page bridge for <code>runtime.sendMessage</code>; <code>runtime.connect</code> ports from pages never connect'],
              ['Host permissions', 'Shown in the install prompt', 'Shown in the install prompt from Firefox 127; users can revoke them per site', 'Drops <code>:*</code> port wildcards and patterns Firefox can\'t parse'],
              ['Permissions Firefox lacks', 'e.g. <code>fontSettings</code>, <code>offscreen</code>', 'Warned about, API missing', 'Removes them and reports each one'],
              ['Install-time permissions', 'Optional <code>contextMenus</code>, <code>storage</code> work', 'Ignored in <code>optional_permissions</code>', 'Moves them to <code>permissions</code>'],
              ['Signing', 'Chrome Web Store', 'Mozilla signature required in release and Beta', '<code>--sign amo</code>, <code>unsigned</code> or <code>temporary</code>'],
            ],
            note: 'Firefox sources: MDN <a href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background">background</a> and <a href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/host_permissions">host_permissions</a>, Extension Workshop on <a href="https://extensionworkshop.com/documentation/develop/extensions-and-the-add-on-id/">add-on IDs</a>, and the <a href="/lavaduct-cli/docs/firefox-quirks/">Firefox quirks</a> Lavaduct documents.',
          },
        },
        {
          h: 'Background: an event page, not a worker',
          html: `<p>This row stops more ports than any other. Firefox's event page is a real document with a <code>window</code> and a DOM, and Firefox unloads it after about 30 seconds without extension API activity. Worker globals such as <code>importScripts</code>, <code>clients</code> and <code>ServiceWorkerGlobalScope</code> aren't there, so code that leans on them throws before it registers its listeners. The <a href="/lavaduct-cli/guides/firefox-background-service-worker/">service worker guide</a> has the manifest fix and each failure in detail.</p>`,
        },
        {
          h: 'chrome.offscreen and chrome.sidePanel',
          html: `<p>Chrome added offscreen documents because a service worker has no DOM. Firefox never needed them, since its background already has one: DOM parsing or audio can run in the event page directly. The catch is idle unloading. Audio that plays longer than the idle window needs something that keeps the page awake, and Lavaduct's shim does that while its stand-in offscreen frame is open.</p>
<p>Firefox's <code>sidebar_action</code> behaves differently from a side panel in ways code notices. There's one sidebar per window and it stays put as you switch tabs. It starts closed after install, and <code>open()</code> works only in response to a user action, so a panel opened from a timer or a message handler is refused. A shim can map the API; it can't lift that rule.</p>`,
        },
        {
          h: 'Network blocking: webRequest and declarativeNetRequest',
          html: `<p>Chrome reserves blocking <code>webRequest</code> for policy-installed MV3 extensions. Firefox kept it for every add-on, without a prompt, but throws when a <code>"blocking"</code> listener is registered without <code>webRequestBlocking</code>. Store manifests never declare that permission, so a Chrome build with a Firefox-only branch can die on that line.</p>
<p>declarativeNetRequest is where ad blockers hurt. Their default filter lists need more than Firefox's 30,000 static rules. Firefox also compiles <code>regexFilter</code> as a JavaScript RegExp, so RE2-only syntax such as <code>[[:alpha:]]</code> is accepted silently and matches something else.</p>`,
        },
        {
          h: 'What works the same',
          html: `<p>The <code>chrome.*</code> namespace and its promise-returning calls work in both browsers, and the everyday APIs (<code>storage</code>, <code>alarms</code>, <code>tabs</code>, <code>scripting</code>, content scripts) exist in both. Mozilla's webextension-polyfill exists to give older Chrome the <code>browser.*</code> namespace; for a Chrome to Firefox port it adds nothing.</p>`,
        },
        {
          h: 'Check your own extension',
          html: `<p>A table can't tell you which rows your code hits. The analyzer can, with the file and line of each finding and a suggested fix:</p>
<pre><code>lavaduct ./my-extension.zip --analyze
lavaduct ./my-extension.zip --analyze --json --report firefox-report.json</code></pre>
<p>The JSON report always has the same keys, among them <code>convertible</code>, <code>blocking</code>, <code>removedPermissions</code>, <code>manifestChanges</code> and <code>issues</code>. The <a href="/lavaduct-cli/guides/port-chrome-extension-to-firefox/">porting guide</a> puts it in order with the manual steps.</p>`,
        },
      ],
      faq: [
        ['Does Firefox support Manifest V3?', '<p>Yes, since Firefox 109. It also still runs Manifest V2 add-ons.</p>'],
        ['Does blocking webRequest still work in Firefox MV3?', '<p>Yes. Declare <code>webRequestBlocking</code> next to <code>webRequest</code>, or a blocking listener throws when it registers.</p>'],
        ['Is browser_specific_settings required in Firefox?', '<p>For submitting an MV3 add-on to AMO, yes: it needs <code>gecko.id</code>. A temporary load from <code>about:debugging</code> works without one.</p>'],
        ['How many declarativeNetRequest rules does Firefox allow?', '<p>30,000 static rules per add-on, at most 20 enabled static rulesets and 1,000 regex rules. The <code>extensions.dnr.guaranteed_minimum_static_rules</code> preference raises the static limit for every add-on in a profile.</p>'],
      ],
      related: ['port-chrome-extension-to-firefox', 'firefox-background-service-worker', 'chrome2moz'],
    },

    // P3: problem / solution
    {
      slug: 'firefox-background-service-worker',
      title: 'Fix "background.service_worker is currently disabled"',
      description: 'Firefox refuses an MV3 background that only declares service_worker. Add background.scripts, then fix importScripts, clients and timers that assume a worker.',
      h1: 'Firefox says background.service_worker is disabled',
      crumb: 'Firefox background service worker',
      updated: UPDATED,
      answer: `<p>Firefox doesn't run service workers for extensions. Its MV3 backgrounds are event pages, so a manifest with only <code>background.service_worker</code> fails with "background.service_worker is currently disabled. Add background.scripts." The fix costs nothing: list the same file under <code>scripts</code> as well. Chrome keeps using the worker and Firefox 121 or later uses the scripts.</p>`,
      sections: [
        {
          h: 'The manifest fix',
          html: `<pre><code>"background": {
  "service_worker": "background.js",
  "scripts": ["background.js"],
  "type": "module"
}</code></pre>
<p>Drop <code>"type"</code> if your worker isn't a module. Firefox runs module background scripts from version 112.</p>
<p>Version history matters here. Chrome before 121 refused an MV3 manifest with <code>scripts</code> in it; Chrome 121 and later ignore the key. Firefox 120 and earlier didn't start the background at all when <code>service_worker</code> was present; Firefox 121 and later start it as expected. If you still support Firefox older than 121, ship a separate Firefox manifest with <code>scripts</code> only. <a href="https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background">MDN's background page</a> has the full support matrix.</p>`,
        },
        {
          h: 'Why the background still breaks',
          html: `<p>Firefox now loads the file, but as a page. Code written for a worker meets a different global object. These are the failures that show up most when real extensions move over:</p>
<ul>
<li><strong><code>importScripts</code> is undefined.</strong> The first call throws before the background registers its listeners, so the add-on looks dead. Move those files into <code>scripts</code>, ahead of the worker, and delete the call.</li>
<li><strong>No <code>clients</code>, no <code>navigator.serviceWorker</code>.</strong> A popup waiting on <code>navigator.serviceWorker.ready</code>, or a background calling <code>clients.matchAll()</code>, throws. Use <code>runtime.sendMessage</code> or ports.</li>
<li><strong>There is a <code>window</code>.</strong> A bundle that checks <code>typeof window === "undefined"</code> to decide it's the background gets the wrong answer and runs its content script path.</li>
<li><strong>No <code>install</code> or <code>activate</code> event, no <code>skipWaiting</code>.</strong> Start up from <code>runtime.onInstalled</code> and top-level code instead.</li>
<li><strong>Assigning <code>self.window</code> or <code>self.localStorage</code> throws.</strong> Both are getter-only on a page, and worker polyfills often set them.</li>
<li><strong>Webpack chunks never load.</strong> A worker bundle that pulls chunks on demand with <code>importScripts</code> finds them missing; list the chunks in <code>scripts</code> too.</li>
</ul>`,
        },
        {
          h: 'The 30-second idle rule',
          html: `<p>Firefox suspends an idle event page after about 30 seconds without extension API activity, and an open port from a content script doesn't keep it awake. The habits from Chrome's worker carry over: keep state in <code>storage</code>, schedule with <code>chrome.alarms</code>, and don't rely on <code>setTimeout</code> or <code>setInterval</code>, because Firefox drops pending timers when it unloads the page.</p>`,
        },
        {
          h: 'When you can\'t edit the source',
          html: `<p>The manual fix assumes readable code you own. For a minified store build, or someone else's extension, Lavaduct CLI rewrites the background while it converts:</p>
<ul>
<li>replaces <code>service_worker</code> with <code>background.scripts</code> and keeps <code>"type": "module"</code>;</li>
<li>finds literal <code>importScripts(...)</code> calls, loads those files ahead of the worker (a hoisted file's own imports first), and neutralizes the call;</li>
<li>lists the webpack chunks the worker would have fetched on demand;</li>
<li>gives the background <code>ServiceWorkerGlobalScope</code>, <code>clients</code>, <code>self.registration</code> and a one-time <code>install</code> and <code>activate</code>, and gives the add-on's pages <code>navigator.serviceWorker</code>, all carried over <code>postMessage</code>;</li>
<li>keeps the event page awake while its offscreen stand-in is open or a <code>waitUntil</code> promise is pending.</li>
</ul>
<pre><code>lavaduct ./my-extension.zip --analyze
lavaduct ./my-extension.zip --sign temporary --install</code></pre>
<p>The analyzer flags each timer in the background and each <code>importScripts</code> call it can't follow. The second command loads the result into a separate <code>lavaduct</code> Firefox profile until Firefox quits. Each workaround is listed in the <a href="/lavaduct-cli/docs/firefox-quirks/">Firefox quirks</a> and <a href="/lavaduct-cli/docs/runtime-shim/">runtime shim</a> docs.</p>`,
        },
        {
          h: 'What no converter can fix',
          html: `<ul>
<li><strong>A <code>fetch</code> handler.</strong> Nothing can answer the add-on's pages the way a worker's fetch handler does.</li>
<li><strong>The Push API.</strong> Firebase Cloud Messaging refuses to start in an event page, so push-driven features never arrive.</li>
<li><strong><code>importScripts</code> with a computed URL.</strong> The converter can't tell which file to load.</li>
<li><strong>Long work outside the keep-alive cases.</strong> It has to survive the page being unloaded and started again.</li>
</ul>
<p>If the extension depends on one of these, it needs a code change for Firefox. The <a href="/lavaduct-cli/docs/limitations-and-faq/">limitations page</a> has the complete list, and the <a href="/lavaduct-cli/guides/port-chrome-extension-to-firefox/">porting guide</a> covers the rest of the move.</p>`,
        },
      ],
      faq: [
        ['Will Firefox support extension service workers?', '<p>Not today. MDN lists <code>background.service_worker</code> as unsupported in Firefox and points to <a href="https://bugzil.la/1573659">bug 1573659</a>.</p>'],
        ['Can one background.js serve both Chrome and Firefox?', '<p>Yes, if it avoids worker-only globals or checks for them first, for example <code>typeof importScripts === "function"</code>. List it under both <code>service_worker</code> and <code>scripts</code>.</p>'],
        ['Why does my Firefox background stop after half a minute?', '<p>Firefox unloads an idle event page after about 30 seconds. It wakes on the next event it has a listener for, so register listeners at the top level and keep state in <code>storage</code>.</p>'],
      ],
      related: ['port-chrome-extension-to-firefox', 'firefox-manifest-v3-differences', 'sign-firefox-extension'],
    },

    // P4: how-to, signing
    {
      slug: 'sign-firefox-extension',
      title: 'Signing a Firefox add-on: AMO, web-ext and unlisted',
      description: 'Release Firefox installs only signed add-ons. Get yours signed on addons.mozilla.org, listed or unlisted, with web-ext sign, and avoid the rules AMO rejects on.',
      h1: 'How to sign a Firefox extension',
      crumb: 'Sign a Firefox extension',
      updated: UPDATED,
      answer: `<p>Submit it to addons.mozilla.org (AMO). Mozilla signs add-ons there at no cost, and release and Beta Firefox install nothing without that signature. Pick <strong>listed</strong> to publish on AMO, or <strong>unlisted</strong> to get a signed <code>.xpi</code> you hand out yourself. Upload through the Developer Hub, or from a terminal with <code>web-ext sign</code>.</p>`,
      sections: [
        {
          h: 'Before you upload',
          html: `<ul>
<li><strong>An add-on ID.</strong> MV3 add-ons need <code>browser_specific_settings.gecko.id</code> before submission, and on AMO an ID belongs to whoever submits it first.</li>
<li><strong>A fresh version number.</strong> AMO never accepts the same version twice for one add-on, even after it was rejected or deleted.</li>
<li><strong><code>data_collection_permissions</code></strong> in the gecko block. AMO asks new add-ons for it.</li>
<li><strong>Source code for built code.</strong> Mozilla's <a href="https://extensionworkshop.com/documentation/publish/add-on-policies/">add-on policies</a>, updated December 1, 2026, require a copy of the source for transpiled, minified or machine-generated code, with build instructions.</li>
<li><strong>No text file of 5 MiB or more.</strong> AMO's validator refuses a <code>.js</code>, <code>.json</code> or <code>.html</code> file that large.</li>
</ul>`,
        },
        {
          h: 'Sign from the terminal with web-ext',
          html: `<p>Create a key and secret on AMO's <a href="https://addons.mozilla.org/developers/addon/api/key/">API credentials page</a>. web-ext reads them from the environment:</p>
<pre><code>export WEB_EXT_API_KEY=user:12345:67
export WEB_EXT_API_SECRET=...
web-ext sign --source-dir ./my-extension --channel unlisted</code></pre>
<p><code>--channel</code> is required. With <code>unlisted</code>, web-ext waits for the signature and downloads the signed <code>.xpi</code>. With <code>listed</code>, it creates the public listing or adds a version to it. <code>--upload-source-code</code> attaches a source archive for reviewers.</p>
<p>One current problem: since late October 2026 AMO has answered 404 when a client polls an unlisted version for its signing status (<a href="https://github.com/mozilla/web-ext/issues/3913">web-ext#3913</a>). If the signed file doesn't arrive, download it from the Developer Hub.</p>`,
        },
        {
          h: 'Listed or unlisted',
          html: `<p>A listed add-on gets a public page on AMO, needs listing metadata, and goes through review before the public sees it. Firefox updates it from AMO.</p>
<p>An unlisted add-on is signed automatically for self-distribution and never appears on the site. It still falls under Mozilla's policies: it can be reviewed after signing and disabled later. Unlisted fits internal tools, betas, and builds you only want on your own machines.</p>`,
        },
        {
          h: 'Testing without a signature',
          html: `<ul>
<li>Any Firefox loads an unsigned add-on temporarily from <code>about:debugging</code>, until it quits.</li>
<li>Nightly, Developer Edition, ESR and unbranded builds install unsigned add-ons when <code>xpinstall.signatures.required</code> is <code>false</code> in <code>about:config</code>.</li>
<li>Release and Beta are built with signing enforced, so that preference does nothing there.</li>
</ul>
<p>The Lavaduct app guides have a walkthrough for <a href="/lavaduct/guides/install-unsigned-add-on-in-firefox/">installing an unsigned add-on in Firefox</a>.</p>`,
        },
        {
          h: 'Signing a converted Chrome extension',
          html: `<p>Lavaduct CLI signs through AMO's unlisted channel as part of a conversion. With credentials set, the default <code>--sign auto</code> uploads the add-on, waits for Mozilla's signature and writes <code>&lt;Name&gt;-signed.xpi</code> next to the unsigned file:</p>
<pre><code>export LAVADUCT_AMO_KEY=user:12345:67
export LAVADUCT_AMO_SECRET=...
lavaduct --doctor
lavaduct ./my-extension.zip --data-collection none --install</code></pre>
<p><code>--doctor</code> checks the credentials against AMO. Pass <code>--data-collection none</code> only when it's true for the extension. The run takes care of the parts of AMO that trip people up:</p>
<ul>
<li><strong>ID collisions.</strong> Without <code>--addon-id</code>, the ID combines the extension's Chrome ID with a random salt kept on your machine, so it stays the same for you and never clashes with anyone else's.</li>
<li><strong>Reused versions.</strong> When the contents changed but the version didn't, it adds or raises a fourth component: 1.2.3 becomes 1.2.3.1.</li>
<li><strong>Waiting.</strong> It waits out AMO's limit of about ten submissions an hour. After 15 minutes without a signature it prints the status URL and exits, and the same command resumes later.</li>
<li><strong>Oversized files.</strong> It stops before uploading if a text file reaches 5 MiB.</li>
<li><strong>Credentials.</strong> It also reads web-ext's <code>WEB_EXT_API_KEY</code> and <code>WEB_EXT_API_SECRET</code>, and never writes the secret to disk.</li>
</ul>
<p>Without credentials it installs unsigned into Nightly, Developer Edition or ESR, or loads the add-on temporarily, and prints which route it took. It never signs listed; use the Developer Hub or <code>web-ext sign --channel listed</code> for a public listing. Only submit extensions you're allowed to redistribute. More in the <a href="/lavaduct-cli/docs/amo-signing/">AMO signing</a> and <a href="/lavaduct-cli/docs/install-and-profiles/">install and profiles</a> docs.</p>`,
        },
      ],
      faq: [
        ['Why does Firefox say an add-on could not be verified?', '<p>The <code>.xpi</code> isn\'t signed by Mozilla, and release or Beta Firefox won\'t install it. Sign it through AMO, use Nightly, Developer Edition or ESR with signature checks off, or load it temporarily.</p>'],
        ['Does signing a Firefox extension cost anything?', '<p>No. AMO signs listed and unlisted add-ons for free. You need a free AMO developer account.</p>'],
        ['Can I reuse a version number after AMO rejected it?', '<p>No. AMO never accepts a version twice for the same add-on, rejected or deleted ones included. Raise the version, for example by adding a fourth number.</p>'],
        ['Do I have to send AMO my source code?', '<p>When the package contains transpiled, minified or machine-generated code, yes. Mozilla\'s policies require the original source and instructions to reproduce the build.</p>'],
      ],
      related: ['port-chrome-extension-to-firefox', 'firefox-manifest-v3-differences', 'firefox-background-service-worker'],
    },
  ],

  vs: [
    {
      slug: 'chrome2moz',
      title: 'chrome2moz vs Lavaduct CLI: two Chrome to Firefox converters',
      description: 'chrome2moz and Lavaduct CLI both turn Chrome MV3 extensions into Firefox add-ons. Licenses, inputs, shims, signing and CI, and when each is the better pick.',
      h1: 'chrome2moz vs Lavaduct CLI',
      crumb: 'chrome2moz vs Lavaduct CLI',
      published: UPDATED,
      updated: '2026-12-22',
      answer: `<p>Both convert a Chrome MV3 extension into a Firefox add-on: they rewrite the manifest, turn the service worker into an event page and add shims for Chrome-only APIs. chrome2moz is a Rust tool with a browser UI, an MIT license and a shortcut-conflict checker. Lavaduct CLI is an npm package that also takes Chrome Web Store links, signs the add-on through AMO and installs it into the Firefox and profile you pick.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>Each cell comes from the tool's own README or help text. "Not mentioned" means chrome2moz's README doesn't cover it, not that the tool can't do it.</p>`,
          table: {
            head: ['', 'chrome2moz', 'Lavaduct CLI'],
            rows: [
              ['License', 'MIT, per its README', 'PolyForm Shield 1.0.0: source available; use, modify and share, but not to build a competing product'],
              ['Install', 'Clone and <code>cargo build --release</code>; or the web UI', '<code>npm install -g @wodiom/lavaduct</code>; Node.js 22.13+, no runtime dependencies'],
              ['Browser UI', 'Yes, with a live demo on GitHub Pages', 'No (the separate Lavaduct app is a desktop GUI)'],
              ['Inputs', '<code>.crx</code>, <code>.zip</code>, unpacked folder', '<code>.crx</code>, <code>.zip</code>, <code>.xpi</code>, unpacked folder, Chrome Web Store link, direct URL; several per run'],
              ['Analyze only', '<code>analyze</code> command', '<code>--analyze</code>, with <code>--json</code> and <code>--report &lt;file&gt;</code>'],
              ['Background worker', 'Rewritten to <code>background.scripts</code>; <code>importScripts</code> files added to the manifest', 'Rewritten to <code>background.scripts</code>; literal <code>importScripts</code> hoisted; <code>clients</code> and <code>navigator.serviceWorker</code> emulated'],
              ['Side panel', '<code>sidePanel</code> shim on <code>sidebarAction</code>', '<code>side_panel</code> mapped to the sidebar; <code>chrome.sidePanel</code> shim'],
              ['Offscreen', 'Shim via Web Workers or content scripts', 'Hidden frame in the background page'],
              ['Keyboard shortcuts', 'Conflict check against 60+ Firefox shortcuts', 'Drops chords Firefox refuses; no conflict check'],
              ['<code>chrome.debugger</code>, <code>getAuthToken</code>, native messaging', 'Not mentioned', 'DevTools protocol emulation, <code>getAuthToken</code> shim, Firefox native host manifests'],
              ['declarativeNetRequest', 'Not mentioned', 'Drops rules Firefox can\'t evaluate, rewrites <code>data:</code> redirects, raises the static rule limit'],
              ['Output', '<code>.xpi</code>', '<code>.xpi</code>, staged folder, <code>CONVERSION_REPORT.md</code>'],
              ['Signing and install', 'Not mentioned; load it yourself in <code>about:debugging</code>', '<code>--sign amo</code>, <code>unsigned</code> or <code>temporary</code>, with <code>--install</code>, <code>--firefox</code>, <code>--profile</code>'],
              ['CI', 'Differential e2e tests of the converter itself', '<code>--strict</code>, <code>--headless</code> load check, exit codes 0, 1, 2 and 130'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://github.com/OtsoBear/chrome2moz">github.com/OtsoBear/chrome2moz</a> (README and source; the repository has no LICENSE file, its README states MIT) and in the <a href="https://github.com/Wodiom/Lavaduct">Lavaduct README</a>.',
          },
        },
        {
          h: 'Where chrome2moz is the better pick',
          html: `<ul>
<li><strong>You need an OSI open source license.</strong> MIT lets you fork it into anything, a competing product included. Lavaduct's PolyForm Shield license is source available, not open source: you can use, change and share it, but not build a product that competes with it.</li>
<li><strong>You want nothing installed.</strong> chrome2moz's web UI runs in the browser. Drop in a ZIP, analyze it and download the Firefox build.</li>
<li><strong>Your extension defines keyboard shortcuts.</strong> Its <code>check-shortcuts</code> command compares them with more than 60 built-in Firefox shortcuts. Lavaduct only removes chords Firefox rejects outright; it won't warn that a valid chord collides with one of Firefox's.</li>
<li><strong>You value cross-browser test evidence.</strong> chrome2moz runs a corpus of extensions in Chromium and the converted builds in Firefox, diffs their API-call traces, and fails CI on unexpected divergence. Lavaduct has a unit test suite and a log of real extensions tested by hand, so far all on macOS.</li>
</ul>`,
        },
        {
          h: 'Where Lavaduct CLI is the better pick',
          html: `<ul>
<li><strong>You want the add-on installed, not just converted.</strong> One run can sign through AMO, install unsigned into Nightly, Developer Edition or ESR, or load the add-on temporarily into its own profile. <code>--doctor</code>, <code>--list</code> and <code>--uninstall</code> manage what's there afterwards.</li>
<li><strong>You start from the Chrome Web Store.</strong> Paste the store link; Lavaduct downloads the CRX and recovers its public key, which keeps the Chrome ID available to the conversion.</li>
<li><strong>The extension uses APIs chrome2moz's README doesn't mention.</strong> <code>chrome.debugger</code>, native messaging, <code>externally_connectable</code> pages and large declarativeNetRequest rulesets all have handling.</li>
<li><strong>You want a CI gate.</strong> <code>--analyze --json</code> returns a fixed set of keys, <code>--strict</code> fails on warnings the conversion doesn't fix, and <code>--headless</code> checks that Firefox 138 or later actually loads the add-on.</li>
</ul>`,
        },
        {
          h: 'The same job in each tool',
          html: `<pre><code># chrome2moz, from a clone
cargo build --release
./target/release/chrome2moz analyze -i ./chrome-extension
./target/release/chrome2moz convert -i ./chrome-extension -o ./output

# Lavaduct CLI
npm install -g @wodiom/lavaduct
lavaduct ./chrome-extension --analyze
lavaduct ./chrome-extension -o ./output</code></pre>
<p>chrome2moz's README estimates that about 90% of conversions work automatically and the rest may need manual changes. Lavaduct lists what it can't fix, API by API, on its <a href="/lavaduct-cli/docs/limitations-and-faq/">limitations page</a>. Neither replaces testing the add-on in Firefox. For what both tools are rewriting and why, see the <a href="/lavaduct-cli/guides/firefox-manifest-v3-differences/">Firefox MV3 differences</a> and the <a href="/lavaduct-cli/guides/port-chrome-extension-to-firefox/">porting guide</a>.</p>`,
        },
      ],
      faq: [
        ['Is Lavaduct CLI open source?', '<p>Its source is on GitHub under the PolyForm Shield License 1.0.0. That license allows using, modifying and sharing it, except to build a competing product, so it isn\'t an OSI-approved open source license.</p>'],
        ['Do I need Firefox installed to convert?', '<p>Not for Lavaduct: converting and analyzing work without Firefox, which it needs only to install. chrome2moz\'s README has you load the converted add-on yourself through <code>about:debugging</code>.</p>'],
        ['Can I use both tools?', '<p>Yes. They read the same inputs, so you can check shortcuts with chrome2moz and convert, sign or install with Lavaduct, or compare their output on the same package.</p>'],
      ],
      related: ['port-chrome-extension-to-firefox', 'firefox-manifest-v3-differences', 'sign-firefox-extension'],
    },
  ],
};
