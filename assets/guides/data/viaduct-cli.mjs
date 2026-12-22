// Guides and comparison pages for Viaduct CLI (/viaduct-cli/).
// Facts: viaduct-cli/index.html, viaduct-cli/docs/, and the converter's README and src/cli.ts help text.
// Apple facts checked December 1, 2026 on developer.apple.com.

const APPLE_PACKAGING = 'https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari';
const APPLE_ASC = 'https://developer.apple.com/documentation/safariservices/packaging-and-distributing-safari-web-extensions-with-app-store-connect';
const APPLE_DISTRIBUTE = 'https://developer.apple.com/documentation/safariservices/distributing-your-safari-web-extension';
const APPLE_COMPAT = 'https://developer.apple.com/documentation/safariservices/assessing-your-safari-web-extension-s-browser-compatibility';
const REVIEW = 'https://developer.apple.com/app-store/review/guidelines/';

export default {
  dir: '/viaduct-cli/',
  name: 'Viaduct CLI',
  brand: 'Viaduct',
  cli: true,
  theme: { canvas: '#070908', surface: '#0E1211', elevated: '#151A19', card: '#1B211F', ink: '#ECF2F0', body: '#A3B0AD', mute: '#85938F', accent: '#2DD4BF', onAccent: '#04211D' },
  mark: { src: '/viaduct/assets/viaduct-appicon.png', w: 21, h: 21 },
  icon: '/viaduct/assets/viaduct-icon-dark.png',
  og: '/viaduct-cli/assets/viaduct-cli-og.jpg',
  ogAlt: 'The word viaduct in large monospace type with a teal terminal cursor, above the line: Port your Chrome extension to Safari, in one command',
  primary: { label: 'Start using', href: '/viaduct-cli/docs/' },
  secondary: { label: 'GitHub', href: 'https://github.com/Wodiom/Viaduct-CLI' },
  pitch: 'A macOS command-line tool that converts your Chrome extension for Safari, reports what Safari handles differently, and builds a signed app for Mac, iPhone or iPad.',
  footerLinks: [
    ['Guides', '/viaduct-cli/guides/'],
    ['Docs', '/viaduct-cli/docs/'],
    ['GitHub', 'https://github.com/Wodiom/Viaduct-CLI'],
    ['npm', 'https://www.npmjs.com/package/@wodiom/viaduct'],
    ['Viaduct for Mac', '/viaduct/'],
    ['Security', '/viaduct/security.html'],
  ],
  hub: {
    title: 'Viaduct CLI guides: Safari extensions for developers',
    description: 'Guides for developers bringing their own Chrome extension to Safari: porting, CI, iPhone and iPad installs, App Store publishing, and Apple\'s packager compared.',
    h1: 'Guides for porting your extension to Safari',
    intro: 'Each guide starts with what Apple ships for free with Xcode, then shows where the <code>viaduct</code> command saves a step. Every flag on these pages is in the <a href="/viaduct-cli/docs/cli-reference/">CLI reference</a>.',
  },

  guides: [
    // ───────────────────────── Port ─────────────────────────
    {
      slug: 'port-chrome-extension-to-safari',
      title: 'Port a Chrome Extension to Safari: What Breaks',
      description: 'Porting your own Chrome extension to Safari? Start with Apple\'s packager, then work through the manifest keys and chrome.* APIs Safari treats differently.',
      h1: 'Porting your Chrome extension to Safari: what Safari handles differently',
      crumb: 'Port a Chrome extension to Safari',
      published: '2026-12-01',
      updated: '2026-12-22',
      answer: `<p>Run Apple's packager, <code>xcrun safari-web-extension-packager</code>, on your extension folder. It gives you an Xcode project with an app that installs the extension, and it warns about manifest keys Safari doesn't support. It says nothing about your JavaScript, so the API differences below usually show up only when you test.</p><p><code>viaduct my-extension.zip --analyze</code> reads the whole extension and lists those differences with a file, a line and a fix, before anything is converted.</p>`,
      media: { src: '/viaduct/assets/viaduct-dark-reader-safari.webp', w: 1400, h: 1071, alt: 'Dark Reader\'s popup open in Safari on a Mac, over the Chrome Web Store page', caption: 'Dark Reader, converted by the same converter Viaduct CLI runs, working in Safari on macOS.' },
      sections: [
        {
          h: 'The route Apple ships with Xcode',
          html: `<p>You need a Mac with the full Xcode app installed. The Command Line Tools alone don't include the packager. Then:</p>
<pre><code>xcrun safari-web-extension-packager ./my-extension --copy-resources</code></pre>
<p>Without <code>--copy-resources</code> the project points at your original files, so edits flow both ways. With it, the project gets its own copy. Build and run the generated app in Xcode, then turn the extension on in Safari Settings → Extensions. An unsigned build only loads while Develop → Allow Unsigned Extensions is on, and Safari turns that off again when it quits.</p>
<p>The packager prints a warning for each manifest key the current Safari doesn't support. For everything else, Apple points you to its <a href="${APPLE_COMPAT}">browser compatibility guide</a>, which you check against your code by hand.</p>`,
        },
        {
          h: 'Manifest changes Safari needs',
          html: `<ul>
<li><strong>Persistent backgrounds.</strong> Safari refuses an MV3 extension with a persistent background, with the message "a manifest_version &gt;= 3 must be non-persistent". A service worker has to become a non-persistent background page.</li>
<li><strong><code>background.type: "module"</code>.</strong> A known cause of popups that fail without an error in Safari and TestFlight builds.</li>
<li><strong>A version cap.</strong> If <code>browser_specific_settings.safari</code> carries a maximum like <code>18.*</code>, the extension is hidden on Safari 18 and later, Safari 26 included. Set <code>strict_min_version</code> and leave the maximum out.</li>
<li><strong>Icons.</strong> Safari only renders PNG. An SVG or WebP icon shows up blank, and the App Store rejects it.</li>
<li><strong>Host patterns in <code>permissions</code>.</strong> Under MV3 Safari ignores them there. They belong in <code>host_permissions</code>.</li>
<li><strong><code>version</code>.</strong> It becomes the app's <code>CFBundleShortVersionString</code>, which allows at most three dot-separated numbers. <code>0.0.3.3</code> or <code>1.2-rc1</code> fails the Xcode build.</li>
<li><strong>Keyboard commands.</strong> A chord with no Ctrl, Command or Alt is dropped without a warning, and Safari accepts at most four commands with a suggested key.</li>
<li><strong><code>use_dynamic_url</code>.</strong> Safari can't serve a web-accessible resource marked this way, so <code>chrome.runtime.getURL()</code> returns a URL that 404s. This is a common reason an in-page panel toggles but never appears.</li>
<li><strong>Chrome-only keys</strong> such as <code>key</code>, <code>update_url</code> and <code>minimum_chrome_version</code> mean nothing to Safari.</li>
</ul>`,
        },
        {
          h: 'API differences you find at runtime',
          html: `<h3>Background timers</h3>
<p>Safari suspends background pages aggressively. <code>setTimeout</code> and <code>setInterval</code> in the background are unreliable; use <code>chrome.alarms</code> and keep state in <code>storage.local</code>.</p>
<h3>storage.sync</h3>
<p>Calls work and data persists, but Safari keeps it on one device. Converting with <code>--icloud-sync</code> syncs it through iCloud, which takes a paid Apple Developer team. To share state with browsers other than Safari, you need your own sync service.</p>
<h3>Toolbar buttons with no popup</h3>
<p>In viaduct's testing, Safari 26 doesn't deliver <code>action.onClicked</code> to a converted background, and <code>commands.onCommand</code> doesn't fire either. A button that toggles in-page UI does nothing. Giving the action a real <code>default_popup</code> is the dependable fix.</p>
<h3>Hardcoded extension URLs</h3>
<p>Each Safari install gets its own origin, so a literal <code>chrome-extension://&lt;id&gt;/</code> never resolves. Build URLs with <code>chrome.runtime.getURL()</code>.</p>
<h3>Sign-in with chrome.identity</h3>
<p>OAuth clients registered against your Chrome extension's ID and scheme can't complete in Safari. The provider needs a Safari redirect or a hosted HTTPS callback.</p>
<h3>Blocking webRequest and header rules</h3>
<p>Safari ignores a blocking <code>webRequest</code> return value, so request blocking has to move to <code>declarativeNetRequest</code>. DNR <code>modifyHeaders</code> rules are accepted and then never applied. In a converted extension, viaduct's shim applies the request-header rules that target the extension's own <code>fetch</code> and XHR calls. Rules for web pages still do nothing.</p>
<h3>Native messaging</h3>
<p>There's no host manifest. Messages go to the app that contains the extension, and you answer them in its <code>SafariWebExtensionHandler</code>. In a project viaduct generates, put that code in <code>ViaductNativeHooks.swift</code>, which later conversions keep.</p>
<h3>MAIN-world content scripts</h3>
<p><code>world: "MAIN"</code> needs Safari 18.4 or later. On older versions the script doesn't run at all.</p>`,
        },
        {
          h: 'Get the list for your own extension',
          html: `<p>Install the CLI with <code>npm i -g @wodiom/viaduct</code> (macOS, Xcode, Node.js 18.11 or newer). It takes a <code>.zip</code>, a <code>.crx</code>, an unpacked folder, or a link from the Chrome Web Store, Edge Add-ons or Opera add-ons. Then:</p>
<pre><code>viaduct ./my-extension --analyze --report safari-report.md</code></pre>
<p>Nothing is converted. Each finding is tagged: <code>[auto-fixed]</code> means the manifest rewrite handles it, and <code>[shimmed]</code> means viaduct's runtime shim emulates the API so the feature keeps working. Untagged findings need a look from you. The run also prints the exact manifest changes a conversion would make. Here is part of a run on Dark Reader's Web Store package:</p>
<pre><code>• [content_scripts] manifest.json
  content_scripts[0] uses world:"MAIN"; supported only on Safari 18.4+ and has no chrome.* access.
  fix: Provide an ISOLATED-world fallback, or feature-detect and degrade on older Safari.

5 warnings · 8 info (3 auto-fixed, 1 shimmed)
Convertible: no blocking issues.</code></pre>
<p>To try it in Safari without an Xcode build, stage it for Safari's Add Temporary Extension:</p>
<pre><code>viaduct ./my-extension --temp-load --watch</code></pre>
<p>Then turn on Settings → Advanced → Show features for web developers. In Settings → Developer, turn on Allow Unsigned Extensions, click Add Temporary Extension and pick the staged folder. <code>--watch</code> stages the extension again each time you save; press Reload on it in Settings → Extensions to see the edit. It has to be added again after Safari restarts. For a build that stays installed, <code>viaduct ./my-extension --install --team auto</code> signs it with the Apple team in your Xcode.</p>`,
        },
        {
          h: 'Fix it in your code or let the shim cover it',
          html: `<p>The shim exists so a converted extension loads instead of throwing on its first missing API. For code you own, a real fix is usually better: swap timers for alarms, give the toolbar button a popup, move host patterns. Re-run <code>--analyze</code> after each change and watch the count drop. Running a conversion with <code>--no-shim</code> shows you how the extension behaves with nothing covering for it.</p>
<p>The next steps are covered separately: <a href="/viaduct-cli/guides/safari-extension-iphone-ipad/">iPhone and iPad</a>, <a href="/viaduct-cli/guides/safari-extension-ci/">a CI check</a>, and <a href="/viaduct-cli/guides/publish-safari-extension-app-store/">the App Store</a>. If you only want to use someone else's extension in Safari, the <a href="/viaduct/guides/chrome-extension-to-safari-converter/">Mac app guide</a> fits better.</p>`,
        },
      ],
      faq: [
        ['Why does Safari say "a manifest_version >= 3 must be non-persistent"?', '<p>Your MV3 background is declared persistent, or a service worker was carried over as-is. Safari requires a non-persistent background. Mark it <code>"persistent": false</code>; viaduct does this automatically when it converts.</p>'],
        ['Can I port a Manifest V2 extension?', '<p>Yes. viaduct converts both MV2 and MV3. It detects which one it has and sets <code>persistent: false</code> on MV2 backgrounds too.</p>'],
        ['Does chrome.storage.sync work in Safari?', '<p>It reads and writes, and the data stays on that device. Converting with <code>--icloud-sync</code> and a paid Apple Developer team syncs it through iCloud to the user\'s other Macs, iPhones and iPads.</p>'],
        ['Which Safari version should I target?', '<p>viaduct sets <code>strict_min_version</code> to 15.4 by default. Use <code>--min-safari 18.4</code> if you rely on MAIN-world content scripts.</p>'],
      ],
      related: ['safari-web-extension-converter', 'safari-extension-iphone-ipad', 'safari-extension-ci', 'publish-safari-extension-app-store'],
    },

    // ───────────────────────── CI ─────────────────────────
    {
      slug: 'safari-extension-ci',
      title: 'Safari extension CI with GitHub Actions and Xcode',
      description: 'Apple ships no CI action for Safari extensions. Set up a macOS runner job that fails on Safari compatibility warnings and builds the app without secrets.',
      h1: 'Checking and building a Safari extension in GitHub Actions',
      crumb: 'Safari extension CI',
      published: '2026-12-01',
      updated: '2026-12-22',
      answer: `<p>Apple doesn't publish a CI action for Safari Web Extensions. You need a macOS runner with Xcode, which GitHub's hosted macOS images include, and you call Apple's packager and <code>xcodebuild</code> yourself. Viaduct CLI fits in that job as a compatibility gate: <code>viaduct ./extension --analyze --strict</code> exits 1 on any Safari warning the conversion doesn't fix, and a <code>--ci</code> build compiles the app with no Apple account or secrets. Signing for distribution and uploading need both, so they go in a separate job.</p>`,
      sections: [
        {
          h: 'With Apple\'s tools only',
          html: `<p>The packager has flags for running unattended:</p>
<pre><code>xcrun safari-web-extension-packager ./extension \\
  --project-location build \\
  --app-name MyExtension \\
  --bundle-identifier com.example.myextension \\
  --swift --macos-only --copy-resources \\
  --no-open --no-prompt --force</code></pre>
<p><code>--copy-resources</code> matters in CI: without it the project only references your checkout. You then build the generated project with <code>xcodebuild</code>. Two things to know before you script it:</p>
<ul>
<li>Don't build with <code>CODE_SIGNING_ALLOWED=NO</code> if you plan to load the result. It strips the App Sandbox entitlement, and Safari won't register an extension without it. An ad-hoc identity (<code>CODE_SIGN_IDENTITY=-</code>) keeps the entitlement.</li>
<li>From Xcode 27.2 the packager writes <code>project.xcproj</code>, a JSON file, instead of <code>project.pbxproj</code>. A <code>sed</code> step that patches the pbxproj silently does nothing on a newer runner image.</li>
</ul>
<p>The packager reports unsupported manifest keys as text, with no machine-readable output or documented exit codes, so it can't fail a build on compatibility.</p>`,
        },
        {
          h: 'A workflow to start from',
          html: `<p>This job installs the CLI, checks the toolchain, fails on any Safari warning, then builds an ad-hoc signed app. The extension source is assumed to be in <code>./extension</code>.</p>
<pre><code>name: safari
on: [push, pull_request]

jobs:
  safari:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install -g @wodiom/viaduct
      - run: viaduct --doctor
      - name: Safari compatibility gate
        run: viaduct ./extension --analyze --strict --report safari-report.md
      - name: Build the Safari app (ad-hoc)
        run: viaduct ./extension --ci --clean -o build/safari
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: safari-report
          path: |
            safari-report.md
            build/safari/CONVERSION_REPORT.md</code></pre>
<p><code>--doctor</code> fails the job early if the runner's Xcode is missing the packager or <code>xcodebuild</code>. <code>--report</code> writes the Markdown report even when the gate fails, so the artifact step uses <code>if: always()</code>. <code>--ci</code> copies resources into the generated project, so the project doesn't depend on the staged folder next to it, and <code>-o</code> pins the output path so later steps can find it.</p>
<p>If you only want the check, the viaduct GitHub Action does it in one step:</p>
<pre><code>- uses: Wodiom/Viaduct-CLI@v3
  with:
    path: extension
    strict: true</code></pre>
<p>It still needs a macOS runner. It writes the result to the job summary and can post it as a pull request comment. Its inputs are in the <a href="/viaduct-cli/docs/github-action/">GitHub Action docs</a>.</p>`,
        },
        {
          h: 'Gating on new issues only',
          html: `<p><code>--strict</code> fails on every warning left to fix, which can be too much for an extension with known, accepted differences. Save a report once, commit it, and pass it back as the baseline:</p>
<pre><code>viaduct ./extension --analyze --json --report viaduct-baseline.json
viaduct ./extension --analyze --strict --baseline viaduct-baseline.json</code></pre>
<p>The second command fails only on issues the baseline doesn't list. Issues match by category, message and file, so one that moved to another line still counts as known. Run the first command again when you accept new ones.</p>`,
        },
        {
          h: 'Writing your own rule on the JSON report',
          html: `<p>The JSON report lets you choose the rule yourself:</p>
<pre><code>viaduct ./extension --analyze --json &gt; safari.json
jq -e '.convertible' safari.json        # same verdict as a real conversion
jq -e '.shimmed == 0' safari.json       # fail if any API relies on the shim
jq '.counts' safari.json                # {"error":0,"warning":2,"info":3}</code></pre>
<p><code>convertible</code> uses the same gate a conversion does, so it never disagrees with a real run. <code>autoFixed</code> and <code>shimmed</code> are separate counts. A rule on <code>shimmed</code> catches the day someone adds an API call that only works through emulation. In JSON mode even a broken archive prints parseable output, <code>{"error": "…", "convertible": false}</code>, so <code>jq</code> doesn't choke on a stack trace.</p>
<p>Shared flags can live in <code>viaduct.config.json</code> at the repo root, which every run reads automatically. Flags typed on the command line win.</p>
<pre><code>{
  "bundle-id": "com.example.myextension",
  "min-safari": "15.4",
  "ci": true
}</code></pre>
<p>One-shot flags like <code>analyze</code>, <code>json</code>, <code>report</code> and <code>baseline</code> can't go in the file.</p>`,
        },
        {
          h: 'Exit codes',
          html: `<p>Every run ends with one of four codes, so a step fails for the right reason:</p>`,
          table: {
            head: ['Code', 'What it means in a job'],
            rows: [
              ['0', 'Converted, built, or analysis found nothing blocking'],
              ['1', 'Blocking issues (or any unfixed warning with <code>--strict</code>), a failed build, export or upload, a failed <code>--doctor</code> check, or an input that couldn\'t be found or downloaded'],
              ['2', 'A usage error: unknown flag, bad value, or flags that can\'t be combined, such as <code>--report</code> without <code>--analyze</code>'],
              ['130', 'The job was cancelled; xcodebuild is stopped first'],
            ],
            note: 'Full list in the <a href="/viaduct-cli/docs/cli-reference/#exit-codes">CLI reference</a>.',
          },
        },
        {
          h: 'Signing and uploading are a separate job',
          html: `<p>The jobs above build ad-hoc, so they need no secrets. A release needs your Apple team:</p>
<pre><code>viaduct ./extension --export app-store --upload --team &lt;id&gt; --bundle-id com.example.myextension</code></pre>
<p>That builds a release archive, signs it for App Store Connect and uploads it. It needs the team's distribution certificate and an Apple account signed in to Xcode, so it suits a Mac you control, such as a self-hosted runner. On a hosted runner, people use <a href="https://fastlane.tools/">fastlane</a>, rxliuli's <a href="https://github.com/rxliuli/safari-webext-publish-action">safari-webext-publish-action</a>, or Apple's packager in App Store Connect, which runs on Xcode Cloud. Each upload of a version needs a higher build number; viaduct uses the current time unless you pass <code>--build-number</code>. The <a href="/viaduct-cli/guides/publish-safari-extension-app-store/">publishing guide</a> covers those routes.</p>
<p>A common split: the viaduct gate runs on every pull request, and the release job runs on tags. For what the gate's findings mean and how to fix them, see <a href="/viaduct-cli/guides/port-chrome-extension-to-safari/">porting your extension to Safari</a>.</p>`,
        },
      ],
      faq: [
        ['Can I run this on a Linux or Windows runner?', '<p>No. Both Apple\'s packager and <code>xcodebuild</code> exist only in Xcode, so the job needs a macOS runner.</p>'],
        ['Does the CI build need an Apple Developer account?', '<p>Not for an ad-hoc build. You need an account only to sign with a team, and the Developer Program to upload.</p>'],
        ['Why does --strict fail an extension that converts fine?', '<p>Without <code>--strict</code>, only errors block. With it, warnings block too. Findings tagged <code>[auto-fixed]</code> never count, because the conversion already resolves them.</p>'],
        ['Can I analyze several extensions in one step?', '<p>Yes, pass several inputs. <code>--json</code>, <code>--report</code>, <code>--baseline</code> and <code>-o</code> cover a single extension, so they are rejected in a batch run; use one step per extension for those.</p>'],
      ],
      related: ['port-chrome-extension-to-safari', 'publish-safari-extension-app-store', 'safari-web-extension-converter'],
    },

    // ───────────────────────── iPhone & iPad ─────────────────────────
    {
      slug: 'safari-extension-iphone-ipad',
      title: 'Your Chrome Extension in Safari on iPhone and iPad',
      description: 'Put your Chrome extension on an iPhone or iPad with Apple\'s packager and Xcode, or with one viaduct command that builds, signs and installs over USB or Wi-Fi.',
      h1: 'Running your Chrome extension in Safari on iPhone and iPad',
      crumb: 'iPhone and iPad',
      updated: '2026-12-01',
      answer: `<p>Safari on iPhone and iPad runs Web Extensions too, packaged inside an iOS app. With Apple's tools you package for iOS, then build and run the app on your device from Xcode. Viaduct CLI does both in one command: <code>viaduct my-extension.zip --platforms ios --install</code> builds the iOS app, signs it with your Apple team and installs it on a paired device. Either way the app must be signed by your team, and other people get it through TestFlight or the App Store.</p>`,
      sections: [
        {
          h: 'What you need first',
          html: `<ul>
<li>A Mac with Xcode. Viaduct's device install uses <code>devicectl</code>, which needs Xcode 15 or newer.</li>
<li>An Apple ID signed in under Xcode → Settings → Accounts. A free personal team works.</li>
<li>The iPhone or iPad paired with the Mac: connect it by USB once and tap Trust.</li>
<li>Developer Mode turned on, under Settings → Privacy &amp; Security on the device.</li>
<li>The device unlocked when the install starts.</li>
</ul>`,
        },
        {
          h: 'With Apple\'s packager and Xcode',
          html: `<p>Package an iOS-only project:</p>
<pre><code>xcrun safari-web-extension-packager ./my-extension --ios-only</code></pre>
<p>If you already have a Mac project from the packager, add iOS to it instead:</p>
<pre><code>xcrun safari-web-extension-packager --rebuild-project ./MyExtension/MyExtension.xcodeproj</code></pre>
<p>In Xcode, pick the iOS scheme, select your team under Signing &amp; Capabilities for both the app and the extension target, choose your device as the run destination and press Run. Apple notes you can test an unsigned iOS extension in the Simulator, but a real device needs a signed build.</p>`,
        },
        {
          h: 'With viaduct',
          html: `<p>Check what the Mac can see:</p>
<pre><code>viaduct --doctor</code></pre>
<p>Besides the toolchain checks, it lists each paired iPhone and iPad with its model, iOS version, UDID, and whether it is reachable and unlocked. Then build and install:</p>
<pre><code>viaduct ./my-extension --platforms ios --install --verify</code></pre>
<p>The run picks the one paired device that is reachable over USB or Wi-Fi and unlocked. If there are none, or several, it stops before building and lists every device with what's wrong with it. Name one when you have more than one:</p>
<pre><code>viaduct ./my-extension --platforms ios --install --device "My iPad"</code></pre>
<p>The team comes from <code>--team</code> or is detected from your Xcode accounts and signing certificates. <code>--verify</code> asks the device whether the app actually landed. On the device, turn the extension on in Settings → Apps → Safari → Extensions. If it has content scripts, set its website access to Allow, since Safari on iOS starts at Ask.</p>
<p>For scripts, <code>viaduct --devices --json</code> lists the paired devices with their connection, lock state and Developer Mode. <code>--result &lt;file&gt;</code> writes one JSON object when an install ends: the team, whether it is free or paid, and when the profile expires, or an <code>errorKind</code> such as <code>locked</code> or <code>developerModeOff</code>.</p>`,
        },
        {
          h: 'An .ipa instead of an install',
          html: `<pre><code>viaduct ./my-extension --platforms ios --ipa ~/Desktop/MyExtension.ipa
viaduct ./my-extension --platforms ios --ipa MyExtension.ipa --unsigned</code></pre>
<p>The first is development-signed and installs on the devices your team's provisioning profile lists, from Finder or Apple Configurator. Adding <code>--device</code> registers that device with the team as part of the build. The <code>--unsigned</code> one is for your own signing tooling; no device installs it as it is.</p>`,
        },
        {
          h: 'What changes on iOS',
          html: `<p>Ask the analyzer with iOS as a target to see the caveats for your code:</p>
<pre><code>viaduct ./my-extension --analyze --platforms ios</code></pre>
<p>The usual findings:</p>
<ul>
<li><strong>No context menus.</strong> <code>chrome.contextMenus</code> works in Safari on the Mac, but iOS has no right-click. One workaround is a <code>contextmenu</code> listener in a content script that relays through <code>runtime.sendMessage</code>.</li>
<li><strong>Gated APIs.</strong> <code>notifications</code>, <code>downloads</code> and <code>cookies</code> are limited on iOS. Feature-detect them.</li>
<li><strong>Small screens.</strong> A popup laid out for a desktop toolbar needs a responsive layout.</li>
</ul>
<p><code>--platforms all</code> generates a project with both apps, but <code>--install</code> then installs the Mac app. The device install needs <code>--platforms ios</code>.</p>`,
        },
        {
          h: 'How long the install lasts',
          html: `<p>A free personal team's provisioning profile expires after about seven days, and the app then stops opening. Re-run the same command to re-sign it. The <a href="/viaduct/guides/safari-extension-7-day-limit/">7-day limit guide</a> explains why. A paid Developer Program team lasts about a year. To give the extension to anyone outside your team's device list, use TestFlight or the App Store, as in the <a href="/viaduct-cli/guides/publish-safari-extension-app-store/">publishing guide</a>.</p>`,
        },
      ],
      faq: [
        ['The install says no device is connected, but my iPhone is right here.', '<p>The run lists each paired device and its problem. "not reachable" means <code>devicectl</code> can\'t see it: plug it in by USB, or wake it on the Mac\'s Wi-Fi network. "locked" means unlock it. A phone on Wi-Fi only can drop out of reach once its screen turns off.</p>'],
        ['The run stops with "Developer Mode is off".', '<p>A team-signed app installs with Developer Mode off but never opens, so the run stops before building. Turn it on in Settings → Privacy &amp; Security → Developer Mode on the device, restart it, and run the command again.</p>'],
        ['Why doesn\'t the iOS build fall back to ad-hoc signing like the Mac build?', '<p>An iPhone or iPad only installs an app signed by a team whose profile lists that device. With no team that can sign, the run stops before building and tells you to sign in under Xcode → Settings → Accounts.</p>'],
        ['Can I install it on a friend\'s iPhone?', '<p>Only if their device is registered in your team\'s profile. Otherwise use TestFlight.</p>'],
        ['Does the same build cover iPad?', '<p>Yes. iPadOS installs iOS apps, and Apple notes the iOS app and extension also run on visionOS.</p>'],
      ],
      related: ['port-chrome-extension-to-safari', 'publish-safari-extension-app-store', 'safari-web-extension-converter'],
    },

    // ───────────────────────── Publish ─────────────────────────
    {
      slug: 'publish-safari-extension-app-store',
      title: 'Publishing a Chrome Extension to the Safari App Store',
      description: 'Three ways to put your Chrome extension on the App Store for Safari: Apple\'s packager with no Mac, Xcode, or one viaduct command, plus checks to run first.',
      h1: 'Publishing your Chrome extension on the App Store for Safari',
      crumb: 'Publish to the App Store',
      published: '2026-12-01',
      updated: '2026-12-22',
      answer: `<p>A Safari extension ships inside an app, so it goes through App Store Connect, TestFlight and App Review, and you need an Apple Developer Program membership. Apple's packager in App Store Connect builds that app from your uploaded extension files with no Mac. On a Mac, you can package with <code>xcrun safari-web-extension-packager</code> and archive in Xcode, or let Viaduct CLI convert, archive and upload in one command. On every route you create the app record, fill in the listing and submit for review in App Store Connect.</p>`,
      sections: [
        {
          h: 'Route 1: App Store Connect, no Mac needed',
          html: `<p>From <a href="${APPLE_ASC}">Apple's guide</a>:</p>
<ol>
<li>In App Store Connect, go to Apps, click +, then New App. Pick macOS, iOS or both, and enter a bundle ID (reverse-DNS, like <code>com.example.myextension</code>) and a SKU.</li>
<li>Open Users and Access, then the Xcode Cloud tab, choose Safari Web Extension Packager and click Upload.</li>
<li>Upload the full contents of your extension, manifest and all resources. Packaging status shows in the same tab.</li>
<li>When it finishes, send the build to testers with TestFlight.</li>
<li>Add the build to your app's version and click Submit. The status goes to In Review, then Ready for Distribution.</li>
</ol>
<p>Packaging time comes out of the 25 Xcode Cloud hours a month that the Developer Program includes. The iOS app also runs on iPadOS and visionOS.</p>`,
        },
        {
          h: 'Route 2: Xcode on a Mac',
          html: `<pre><code>xcrun safari-web-extension-packager ./my-extension \\
  --app-name "My Extension" \\
  --bundle-identifier com.example.myextension \\
  --copy-resources</code></pre>
<p>Set your team for the app and extension targets, choose Product → Archive, and distribute with the App Store Connect method. This route suits you if the container app needs native code, such as a <code>SafariWebExtensionHandler</code> that answers native messages. To ship a Mac version outside the Mac App Store, <a href="${APPLE_DISTRIBUTE}">Apple's distribution guide</a> covers signing with a Developer ID and notarizing.</p>`,
        },
        {
          h: 'Route 3: viaduct on a Mac',
          html: `<p>Create the app record in App Store Connect first, with the same bundle ID. Then:</p>
<pre><code>viaduct ./my-extension --platforms all \\
  --bundle-id com.example.myextension \\
  --export app-store --upload</code></pre>
<p>This converts the extension, builds a release archive for Mac and one for iPhone and iPad, signs them for App Store Connect and uploads them with the Apple account signed in to Xcode. Leave out <code>--upload</code> to get a <code>.pkg</code> and an <code>.ipa</code> in the output folder instead. <code>--export testflight</code> makes a build only internal testers can install.</p>
<ul>
<li><strong>Certificates.</strong> The export needs an Apple Distribution certificate, and a Mac installer certificate for the Mac app. Only the team's Account Holder or an Admin can create them.</li>
<li><strong>Version.</strong> It comes from your manifest, cut to three numbers. The build number is the current time unless you pass <code>--build-number</code>, so each upload gets a higher one.</li>
<li><strong>Category.</strong> The Mac app is marked as productivity. <code>--app-category</code> changes that.</li>
</ul>
<p>To hand out the Mac app yourself, use <code>--export developer-id</code> and notarize the result. <code>--archive</code> on its own leaves the archive for Xcode's Organizer. More in the <a href="/viaduct-cli/docs/build-and-install/#distribution-archive-export-upload">distribution docs</a>.</p>`,
        },
        {
          h: 'Check the extension before you package it',
          html: `<p>A few problems only surface at build time or in review. The analyzer catches them on your source:</p>
<pre><code>npm i -g @wodiom/viaduct
viaduct ./my-extension --analyze --strict --platforms all</code></pre>
<p><code>--strict</code> makes warnings count as blocking, and <code>--platforms all</code> adds the iOS caveats. The findings that matter most for the store:</p>`,
          table: {
            head: ['Finding', 'Why it matters for the App Store'],
            rows: [
              ['Non-PNG icon', 'Safari shows a blank icon and the App Store rejects it'],
              ['Icon file missing from the package', 'Safari fails to load the extension'],
              ['Unresolved <code>__MSG_appName__</code> in <code>name</code>', 'The literal placeholder becomes the name, which review rejects'],
              ['Missing <code>description</code>', 'The App Store requires one; Safari also shows it in Settings'],
              ['Remote origin in CSP <code>script-src</code>', 'Safari forbids remote script in extension pages, and review rejects it'],
              ['<code>version</code> like <code>1.2.0.4</code> or <code>2.0-beta</code>', 'Fails <code>CFBundleShortVersionString</code>, so the build fails'],
              ['Broad host access (<code>&lt;all_urls&gt;</code>)', 'Guideline 4.4.2 says extensions shouldn\'t claim more sites than they need'],
            ],
            note: 'Severities and the full list are in the <a href="/viaduct-cli/docs/analyzer/#master-table">analyzer docs</a>. Guideline text checked December 1, 2026 on <a href="' + REVIEW + '">developer.apple.com</a>.',
          },
        },
        {
          h: 'Fix your source first',
          html: `<p>With routes 1 and 2, your files ship as they are, so apply the fixes to your own extension before you package it. The <code>[shimmed]</code> lines in the report are APIs you have to handle yourself there. With route 3, the app carries viaduct's runtime shim and rewritten manifest, so test the features those lines name on the converted build.</p>
<p>Before you upload, try the build on real hardware under a bundle ID of your own:</p>
<pre><code>viaduct ./my-extension --install --team auto --bundle-id com.example.myextension.dev
viaduct ./my-extension --platforms ios --install --bundle-id com.example.myextension.dev</code></pre>
<p>viaduct's default bundle ID is <code>com.viaduct.&lt;app&gt;</code>, so always pass your own. A <code>.dev</code> suffix keeps test installs apart from the store build. The <a href="/viaduct-cli/guides/safari-extension-iphone-ipad/">iPhone and iPad guide</a> covers device installs.</p>`,
        },
        {
          h: 'Native messaging and the App Sandbox',
          html: `<p>Apps on the Mac App Store must be sandboxed (<a href="${REVIEW}#2.4.5">guideline 2.4.5</a>). When an extension declares <code>nativeMessaging</code>, viaduct removes the sandbox from the container app so its broker can launch a Chrome-style native host; the extension itself stays sandboxed. That build is fine on your own Mac and can't go to the Mac App Store, and an App Store export of one prints a warning. For the store, package with route 2 and answer native messages inside the sandboxed app's <code>SafariWebExtensionHandler</code>, which is where Safari sends them.</p>`,
        },
        {
          h: 'What App Review looks at',
          html: `<p>The app around your extension is reviewed like any app. <a href="${REVIEW}#4.2">Guideline 4.2</a> (minimum functionality) is the usual reason a near-empty container app comes back, and viaduct doesn't design that app for you. Guideline 4.4.2 asks that the extension run on the current Safari and not interfere with Safari's own UI. Test on the newest Safari before submitting. Automating the release on every tag is covered in the <a href="/viaduct-cli/guides/safari-extension-ci/">CI guide</a>.</p>`,
        },
      ],
      faq: [
        ['Do I need a Mac to publish a Safari extension?', '<p>No. The packager in App Store Connect works from any browser. You still need the Apple Developer Program.</p>'],
        ['Does Viaduct CLI upload to App Store Connect?', '<p>Yes. <code>--export app-store --upload</code> sends the build there. You create the app record, fill in the listing and submit it for review in App Store Connect.</p>'],
        ['Can I sell the Mac and iPhone versions as one purchase?', '<p>Apple suggests offering them together as one product when you ship on more than one platform. Choose both platforms when you create the app record.</p>'],
        ['Can I distribute a Mac version outside the App Store?', '<p>Yes. Sign the app with a Developer ID and notarize it. <code>viaduct --export developer-id</code> does the signing; you run the notarization.</p>'],
      ],
      related: ['port-chrome-extension-to-safari', 'safari-extension-ci', 'safari-extension-iphone-ipad', 'safari-web-extension-converter'],
    },
  ],

  vs: [
    {
      slug: 'safari-web-extension-converter',
      title: 'safari-web-extension-converter vs Viaduct CLI',
      description: 'Apple\'s safari-web-extension-converter, now called safari-web-extension-packager, makes the Xcode project. See what Viaduct CLI adds on top, flag by flag.',
      h1: 'Apple\'s safari-web-extension-converter and Viaduct CLI, compared',
      crumb: 'vs safari-web-extension-converter',
      published: '2026-12-01',
      updated: '2026-12-22',
      answer: `<p>Apple's tool, renamed <code>safari-web-extension-packager</code>, comes with Xcode. It creates an Xcode project with an app that installs your extension and warns about unsupported manifest keys; building, signing and code changes are up to you. Viaduct CLI runs that same packager inside one command, and adds a full-extension analysis, a manifest rewrite, a shim for missing <code>chrome.*</code> APIs, and the build, sign, install and App Store export steps. Apple's tool is the better pick when you have no Mac or want a project with nothing added.</p>`,
      sections: [
        {
          h: 'What Apple\'s packager does',
          html: `<pre><code>xcrun safari-web-extension-packager /path/to/extension</code></pre>
<p>It used to be named <code>safari-web-extension-converter</code>. According to <a href="${APPLE_PACKAGING}">Apple's documentation</a> it creates the Xcode project, sets up a macOS or iOS app that installs the extension, and puts your extension files in a Safari Web Extension target. It asks questions interactively unless you pass the answers as flags: <code>--project-location</code>, <code>--app-name</code>, <code>--bundle-identifier</code>, <code>--swift</code> or <code>--objc</code>, <code>--ios-only</code> or <code>--macos-only</code>, <code>--copy-resources</code>, <code>--no-open</code>, <code>--no-prompt</code> and <code>--force</code>. <code>--rebuild-project</code> adds iOS to an existing Mac project.</p>
<p>Its compatibility output is a list of manifest keys the installed Safari doesn't support:</p>
<pre><code>Warning: The following keys in your manifest.json are not supported by your
current version of Safari. If these are critical to your extension, you
should review your code to see if you need to make changes to support Safari:
downloads
offline_enabled</code></pre>
<p>The same packager also runs in App Store Connect, where you upload extension files from a browser and it builds the app on Xcode Cloud. That version needs no Mac.</p>`,
        },
        {
          h: 'What viaduct adds around it',
          html: `<p>One run goes through these steps in order:</p>
<ol>
<li>Reads the input: a <code>.zip</code>, <code>.crx</code>, <code>.xpi</code>, unpacked folder, or a Chrome Web Store, Edge Add-ons or Opera add-ons link it downloads. The archive type comes from the file's bytes, so a renamed CRX still works.</li>
<li>Scans the manifest and the JS, CSS and HTML for what Safari handles differently, and stops on blocking errors unless you pass <code>--force</code>.</li>
<li>Rewrites the manifest: drops Chrome-only keys and unsupported permissions, turns an MV3 service worker into a non-persistent background page, and sets a Safari minimum version.</li>
<li>Injects a runtime shim that stubs or emulates <code>chrome.*</code> APIs Safari lacks, so pages don't throw.</li>
<li>Calls Apple's packager with <code>--swift --no-open --no-prompt --force</code>, then <code>xcodebuild</code>.</li>
<li>Checks the bundle ID on the compiled extension, not just the project file, then installs the app and registers it with Safari if you asked.</li>
</ol>
<pre><code>viaduct ./my-extension --analyze               # report only, nothing written
viaduct ./my-extension --install --team auto   # build, sign, install in Safari
viaduct ./my-extension --no-build --open-xcode # stop at the Xcode project</code></pre>`,
        },
        {
          h: 'Side by side',
          html: `<p>Both command-line tools need a Mac with the full Xcode app.</p>`,
          table: {
            head: ['', 'Apple\'s packager', 'Viaduct CLI'],
            rows: [
              ['Input', 'A folder with your extension files', '<code>.zip</code>, <code>.crx</code>, <code>.xpi</code>, folder, a Chrome Web Store, Edge Add-ons or Opera add-ons link, or download URL; several in one run'],
              ['Compatibility report', 'Manifest keys the installed Safari doesn\'t support', 'Manifest, permissions and source code, each with file, line and a fix (<code>--analyze</code>)'],
              ['Manifest changes', 'None; you edit it', 'Rewritten for Safari; preview with <code>--analyze</code>'],
              ['Missing <code>chrome.*</code> APIs', 'Left to you', 'Runtime shim; turn off with <code>--no-shim</code>'],
              ['Xcode project', 'Swift or Objective-C', 'Swift, generated by Apple\'s packager'],
              ['Build', 'You build in Xcode', 'Runs <code>xcodebuild</code>; ad-hoc unless you pass a team or <code>--install</code> finds one'],
              ['Signing', 'You pick a team in Xcode', '<code>--team &lt;id&gt;</code>, or <code>--team auto</code> to detect it'],
              ['Install in Safari', 'Run the app from Xcode', '<code>--install</code>, with <code>--verify</code> to confirm'],
              ['iPhone and iPad', '<code>--ios-only</code> or <code>--rebuild-project</code>, then run on a device from Xcode', '<code>--platforms ios --install</code> or <code>--ipa</code>'],
              ['Output for scripts', 'Text warnings', '<code>--json</code>, <code>--strict</code>, exit codes 0, 1, 2 and 130'],
              ['Without a Mac', 'Yes, in App Store Connect', 'No'],
              ['App Store upload', 'Yes, from App Store Connect or an Xcode archive', '<code>--export app-store --upload</code>'],
            ],
            note: `Checked December 1, 2026 on developer.apple.com: <a href="${APPLE_PACKAGING}">Packaging a web extension for Safari</a> and <a href="${APPLE_ASC}">Packaging and distributing Safari Web Extensions with App Store Connect</a>. Viaduct CLI rows are from its <a href="/viaduct-cli/docs/cli-reference/">CLI reference</a>.`,
          },
        },
        {
          h: 'Where Apple\'s tool is the better pick',
          html: `<ul>
<li><strong>You don't have a Mac.</strong> Only Apple's App Store Connect version works from a browser.</li>
<li><strong>You want a store build with only your own code in it.</strong> Viaduct can archive and upload the app, but that app carries its shim and rewritten manifest.</li>
<li><strong>You want Objective-C</strong> for the container app. Viaduct always generates Swift.</li>
<li><strong>You'll maintain the project by hand</strong> and want only what Apple generates, with nothing patched in.</li>
<li><strong>You want nothing extra installed.</strong> The packager is already in Xcode; viaduct also needs Node.js 18.11 or newer.</li>
</ul>`,
        },
        {
          h: 'Using both',
          html: `<p>The two work well together. Run <code>viaduct --analyze</code> to get the list of differences, fix them in your source, and use <code>--temp-load</code> or <code>--install</code> to try each change in Safari without opening Xcode. When it's ready, package the release with Apple's tool, or export it with <code>viaduct --export app-store</code>. The <a href="/viaduct-cli/guides/port-chrome-extension-to-safari/">porting guide</a> walks through the differences and the <a href="/viaduct-cli/guides/publish-safari-extension-app-store/">publishing guide</a> covers the release.</p>
<p>Not a developer, and just want a Chrome extension in your own Safari? Viaduct for Mac runs the same converter with no terminal; its <a href="/viaduct/guides/safari-web-extension-converter-alternative/">comparison with Apple's tool</a> is written for that case.</p>`,
        },
      ],
      faq: [
        ['Why does xcrun say "unable to find utility safari-web-extension-converter"?', '<p>Usually the active developer directory points at the Command Line Tools, which don\'t include the packager. Install Xcode and run <code>sudo xcode-select -s /Applications/Xcode.app/Contents/Developer</code>. Recent Xcode releases call the tool <code>safari-web-extension-packager</code>, so try that name too. <code>viaduct --doctor</code> checks for it.</p>'],
        ['Does Viaduct CLI replace Apple\'s packager?', '<p>No. It calls Apple\'s packager to generate the Xcode project, so the project matches what Apple\'s tool makes, with viaduct\'s changes on top.</p>'],
        ['Can I keep editing the generated Xcode project?', '<p>Yes. <code>--no-build --open-xcode</code> stops after the project is created and opens it. By default the project links to viaduct\'s staged copy of the extension; <code>--ci</code> copies the files into the project instead. Converting into the same output folder again keeps the files you added, but regenerates the ones viaduct wrote and saves your edits to those as backups.</p>'],
      ],
      related: ['port-chrome-extension-to-safari', 'publish-safari-extension-app-store', 'safari-extension-ci'],
    },
  ],
};
