// Spyglass guides and comparison pages. Facts are from Spyglass 2.1.0 (released November 8, 2026)
// and the competitor sources linked on each page. Don't add features from the unreleased main branch.

const UPDATED = '2026-12-01';
const DMG = 'https://github.com/Wodiom/spyglass/releases/latest/download/Spyglass.dmg';

const shot = (name, alt, caption) => ({ src: `/spyglass/assets/formats/${name}-2000.webp`, w: 2000, h: 1250, alt, ...(caption ? { caption } : {}) });

export default {
  dir: '/spyglass/',
  name: 'Spyglass',
  cli: false,
  theme: { canvas: '#0F1413', surface: '#151B1A', elevated: '#1B2221', card: '#212827', ink: '#F2F2F0', body: '#A6AFAC', mute: '#87918E', accent: '#B8945F', onAccent: '#17140F' },
  mark: { src: '/spyglass/assets/spyglass-mark.png', w: 21, h: 21 },
  icon: '/spyglass/assets/spyglass-appicon-dark-320.png',
  og: '/spyglass/assets/spyglass-og-2.jpg',
  ogAlt: 'The Spyglass headline beside a Quick Look window showing a Jupyter notebook with a temperature chart',
  primary: { label: 'Download', href: DMG },
  secondary: { label: 'Pricing', href: '/spyglass/#pricing' },
  pitch: 'A Quick Look extension for macOS 14 and later. Press Space on Markdown, code, a notebook, a zip, a SQLite file, an app or a Google Doc and see what is inside. Free for 7 days, then $12 once.',
  footerLinks: [
    ['Guides', '/spyglass/guides/'],
    ['Privacy', '/spyglass/privacy.html'],
    ['Terms', '/spyglass/terms.html'],
    ['Security', '/spyglass/security.html'],
    ['License', '/spyglass/license.html'],
    ['Contact', 'mailto:support@wodiom.com'],
    ['Source', 'https://github.com/Wodiom/spyglass'],
  ],

  hub: {
    title: 'Quick Look guides for Mac, file type by file type',
    description: 'How to preview Markdown, code, JSON, plists, zips, notebooks, folders, SQLite and Google Docs with Quick Look on a Mac, plus fixes for broken plugins.',
    h1: 'Quick Look guides',
    intro: 'Short answers for getting a real preview when you press Space in Finder. Each guide starts with what macOS and Terminal already do for free, then shows where Spyglass helps.',
  },

  guides: [
    // 1
    {
      slug: 'best-quick-look-extensions-mac',
      title: 'Best Quick Look extensions for Mac in 2026, by file type',
      description: 'Which Quick Look extension to install for Markdown, code, archives, apps, notebooks and Google Docs on a Mac, with the free choice named for each file type.',
      h1: 'The best Quick Look extensions for Mac, by file type',
      crumb: 'Best Quick Look extensions',
      updated: UPDATED,
      answer: `<p>Choose by the files you actually press Space on. QLMarkdown is a good free pick for Markdown, and Syntax Highlight is a good free pick for source code. BetterZip's Quick Look extension lists RAR and 7z archives without a BetterZip license, and Apparency and Suspicious Package from Mothers Ruin show app signatures and installer scripts. Spyglass is for people who want one extension that covers Markdown, code, JSON, notebooks, archives, SQLite, apps, folders and Google Drive files, for $12 once after a 7-day trial.</p>`,
      sections: [
        {
          h: 'Start with what macOS already previews',
          html: `<p>Quick Look already handles images, PDFs, audio, video and most document formats. You don't need anything for those. The gaps are developer and power-user files: Markdown shows as raw text, minified JSON is one long line, and a zip, a SQLite database or an app bundle shows a large icon.</p>
<p>Two things to know before you install anything. First, the old <code>.qlgenerator</code> plugins don't load on macOS 15 Sequoia and later, so any tool you pick has to ship a modern Quick Look extension (an <code>.appex</code> inside the app). The <a href="/spyglass/guides/quick-look-plugins-not-working-sequoia/">Sequoia guide</a> covers what replaced the common old plugins. Second, macOS keeps <code>.txt</code> and <code>.csv</code> for its own preview, so no extension can change how those look.</p>`,
        },
        {
          h: 'The free choice for each file type',
          html: `<p>If one or two file types bother you, a free single-purpose tool is often enough. This is what we'd install for each, and what Spyglass does for the same files.</p>`,
          table: {
            head: ['File type', 'Free choice', 'Spyglass 2.1.0'],
            rows: [
              ['Markdown', '<a href="https://github.com/sbarex/QLMarkdown">QLMarkdown</a> (free, notarized, macOS 12+)', 'GitHub-style rendering with alerts, math, Mermaid and images next to the file'],
              ['Source code', '<a href="https://github.com/sbarex/SourceCodeSyntaxHighlight">Syntax Highlight</a> (free, notarized, macOS 12+)', 'About 190 languages, line numbers, executable shebang scripts, Makefiles'],
              ['JSON, YAML, plists', 'Built-in text preview, or <code>jq</code> and <code>plutil -p</code> in Terminal', 'Minified JSON indented in its original key order; binary plists shown as XML'],
              ['Archives', '<a href="https://macitbetter.com/library/betterzip/docs/quick-look-extension/">BetterZip extension</a> (no license needed; includes RAR and 7z)', 'zip, tar, gz, bz2, xz and ISO as a file tree; no RAR or 7z'],
              ['Apps and installers', '<a href="https://mothersruin.com/software/Apparency/">Apparency</a> and <a href="https://mothersruin.com/software/SuspiciousPackage/">Suspicious Package</a>', 'Version, bundle ID, signature and entitlements for .app, .ipa, .pkg, .dmg'],
              ['Jupyter notebooks', 'VS Code, or GitHub for notebooks in a repo', 'Cells, plots, tables, LaTeX and tracebacks, without running anything'],
              ['SQLite', '<code>sqlite3</code> in Terminal (built in)', 'Every table and view with column types and the first 500 rows'],
              ['Folders', 'Column view or the Finder preview pane', 'A Finder-style list with item count and total size'],
              ['Google Drive files', 'Double-click to open in the browser', 'Free card with title and owner; the Drive plan renders the document'],
            ],
            note: 'Competitor details checked December 1, 2026 on each linked project page.',
          },
        },
        {
          h: 'Why stacking five extensions causes trouble',
          html: `<p>macOS uses one Quick Look extension per file type. When two installed apps both claim Markdown, one of them wins, and System Settings only lets you turn whole extensions on or off, not choose per file type. That makes several all-in-one extensions on the same Mac a source of "why is this preview different today" problems. The <a href="/spyglass/guides/quick-look-wrong-preview-fix/">wrong preview guide</a> shows how to find out which one is answering.</p>
<p>Single-purpose tools rarely collide with each other. A Markdown extension and an archive extension claim different types. Trouble starts when a broad extension overlaps a narrow one, so if you keep QLMarkdown, expect to turn off whichever extension you want to lose for Markdown.</p>`,
        },
        {
          h: 'Other all-in-one extensions',
          html: `<p><strong>Peek</strong> is a paid App Store extension for text files: Markdown, code, search inside the preview and many themes. Its latest listed version is from 2022. See <a href="/spyglass/vs/peek/">Spyglass vs Peek</a>.</p>
<p><strong>Glance</strong> (the chamburr project on GitHub) is free and open source, covering code, Markdown, archives including 7z, notebooks and TSV. It isn't notarized, and its official Homebrew cask was disabled in September 2026. See <a href="/spyglass/vs/glance/">Spyglass vs Glance</a>.</p>
<p>Newer options such as Looq and Unfold also cover several formats. Try a couple on the files you use every day before paying for any of them.</p>`,
        },
        {
          h: 'Where Spyglass fits',
          html: `<p>Spyglass makes sense when the list of file types is long: you open READMEs, config files, notebooks, downloaded zips and Python wheels in the same afternoon, or your Finder is full of <code>.gdoc</code> files from Google Drive for desktop. It renders all of those on your Mac, and format previews never go online.</p>
<p>Every format is free for 7 days, with no card or account. After that, Pro is $12 once for all your Macs. The Drive plan is $4 a month and adds rendered Google Docs, Sheets, Slides and Drawings. If the week ends and you don't buy, those files fall back to plain text or a short summary, and the Google Drive cards stay free.</p>`,
          media: { src: '/spyglass/assets/settings/formats.webp', w: 999, h: 896, alt: 'Spyglass Settings, Formats pane: a switch for each kind of file, from Markdown and Jupyter notebooks to executables and folders', caption: 'Each format has its own switch in Spyglass Settings.' },
        },
      ],
      faq: [
        ['Can I install more than one Quick Look extension?', '<p>Yes, as long as they handle different file types. If two claim the same type, macOS picks one. Turn the other off in System Settings, General, Login Items &amp; Extensions, Quick Look (macOS 15 and later).</p>'],
        ['Do old .qlgenerator plugins still work?', '<p>No. macOS 15 Sequoia stopped loading third-party Quick Look generators, and later versions kept that change. You need an app that ships a Quick Look extension instead.</p>'],
        ['Why can\'t any extension change how .txt and .csv files look?', '<p>macOS keeps those types for its own preview and never passes them to a third-party Quick Look extension.</p>'],
      ],
      related: ['quick-look-plugins-not-working-sequoia', 'quick-look-markdown-mac', 'quick-look-wrong-preview-fix', 'peek'],
    },

    // 2
    {
      slug: 'quick-look-plugins-not-working-sequoia',
      title: 'Why your Quick Look plugins stopped working on Sequoia',
      description: 'macOS 15 Sequoia dropped .qlgenerator plugins like QLStephen and QLColorCode. How to find the dead ones, clean them up and what to install in their place.',
      h1: 'Quick Look plugins stopped working on macOS Sequoia',
      crumb: 'Plugins broken on Sequoia',
      updated: UPDATED,
      answer: `<p>macOS 15 Sequoia removed support for third-party Quick Look generators, the <code>.qlgenerator</code> bundles that plugins like QLStephen, QLColorCode and QuickLookJSON used. They can still sit in <code>~/Library/QuickLook</code>, but macOS ignores them, and Tahoe and later releases kept the change. The fix is to replace each one with an app that ships a modern Quick Look extension, an <code>.appex</code> inside the app bundle.</p>`,
      sections: [
        {
          h: 'What changed',
          html: `<p>Apple had been asking developers to move from generators to app extensions since macOS 10.15 Catalina. Sequoia is the first release that won't load third-party generators at all. Howard Oakley's <a href="https://eclecticlight.co/2024/10/31/how-sequoia-has-changed-quicklook-and-its-thumbnails/">write-up on Eclectic Light</a> explains the change in detail. The system's own previewers in <code>/System/Library/QuickLook</code> still carry the old <code>.qlgenerator</code> name, which is why you'll see them listed, but that format is closed to everyone else.</p>
<p>Homebrew followed. The <code>qlstephen</code> cask was disabled on September 27, 2026 and <code>quicklook-json</code> on December 23, 2025, both with the reason "no longer meets criteria" (<a href="https://formulae.brew.sh/api/cask/qlstephen.json">qlstephen</a>, <a href="https://formulae.brew.sh/api/cask/quicklook-json.json">quicklook-json</a>).</p>`,
        },
        {
          h: 'Find the dead plugins on your Mac',
          html: `<p>Look in the two folders where generators were installed:</p>
<pre><code>ls ~/Library/QuickLook /Library/QuickLook</code></pre>
<p>Anything ending in <code>.qlgenerator</code> there is doing nothing. Apps can also carry generators inside their bundle, in <code>Contents/Library/QuickLook</code>. To see what macOS actually uses, list the modern preview extensions it has registered:</p>
<pre><code>pluginkit -m -p com.apple.quicklook.preview</code></pre>
<p>Each line is an <code>.appex</code> with the app it lives in. If a tool you rely on doesn't appear, it isn't previewing anything.</p>`,
        },
        {
          h: 'Clean up',
          html: `<ol>
<li>Uninstall casks you installed with Homebrew, for example <code>brew uninstall --cask qlstephen</code>. Homebrew still lets you uninstall a disabled cask.</li>
<li>Drag any leftover <code>.qlgenerator</code> bundles from the two folders above to the Trash.</li>
<li>Reset Quick Look so it forgets them: <code>qlmanage -r</code> reloads the plugin list and <code>qlmanage -r cache</code> clears the thumbnail cache.</li>
</ol>
<p>Removing them won't fix anything by itself, but it stops old entries from confusing you later when you check what's installed.</p>`,
        },
        {
          h: 'What to install instead',
          html: `<p>Most popular plugins have a modern replacement. Some are free and do one thing, some cover many formats.</p>`,
          table: {
            head: ['Old plugin', 'It previewed', 'Modern replacement'],
            rows: [
              ['QLStephen', 'Plain text files with no extension (README, LICENSE)', '<a href="https://github.com/MyCometG3/QLStephenSwift">QLStephenSwift</a>, free'],
              ['QLColorCode', 'Source code with highlighting', '<a href="https://github.com/sbarex/SourceCodeSyntaxHighlight">Syntax Highlight</a>, free; or Spyglass'],
              ['QuickLookJSON', 'Formatted JSON', 'Spyglass, which indents minified JSON in its original key order'],
              ['Old BetterZip generator', 'Archive contents', 'BetterZip\'s current Quick Look extension, free without a license'],
            ],
            note: 'Homebrew cask status checked December 1, 2026 on <a href="https://formulae.brew.sh/">formulae.brew.sh</a>.',
          },
        },
        {
          h: 'Where Spyglass helps, and where it doesn\'t',
          html: `<p>Spyglass is an extension, so it works on Sequoia, Tahoe and later, and on macOS 14 Sonoma. One install covers Markdown, about 190 programming languages, JSON, YAML, plists, notebooks, diffs, archives, packages, SQLite, apps, folders and Google Drive files.</p>
<p>It is not a QLStephen replacement. macOS labels a plain text file without an extension as generic data, and Spyglass doesn't claim that type. It does recognize scripts without an extension by their shebang line (<code>#!/usr/bin/env python3</code>, for example), but only when the file is marked executable, because that's when macOS hands it over as a Unix executable. Makefiles work too. For README and LICENSE files with no extension, use QLStephenSwift alongside Spyglass, since Spyglass leaves generic data files alone.</p>`,
        },
        {
          h: 'After installing a replacement',
          html: `<p>Move the app into Applications and open it once. That registers its extension. Then press Space on a file it supports. If you still see the old plain preview, the extension may be switched off, or another app may claim the same type. On macOS 15 and later, check System Settings, General, Login Items &amp; Extensions, Quick Look. The <a href="/spyglass/guides/quick-look-wrong-preview-fix/">troubleshooting guide</a> walks through the rest.</p>`,
        },
      ],
      faq: [
        ['Can I turn .qlgenerator support back on?', '<p>No. There is no setting or Terminal command that brings third-party generators back on Sequoia or later.</p>'],
        ['Does this also affect macOS Tahoe?', '<p>Yes. Tahoe kept the Sequoia behavior, so the same replacements apply.</p>'],
        ['Why does qlmanage still list .qlgenerator files?', '<p>Those are Apple\'s own previewers in /System/Library/QuickLook. They keep the old file name, but third-party generators no longer load.</p>'],
      ],
      related: ['best-quick-look-extensions-mac', 'quick-look-wrong-preview-fix', 'quick-look-syntax-highlighting-mac', 'glance'],
    },

    // 3
    {
      slug: 'quick-look-wrong-preview-fix',
      title: 'Quick Look showing the wrong preview? How to fix it',
      description: 'A Quick Look extension is installed but Space shows plain text or another app\'s preview. Check registration, System Settings, the file\'s type and conflicts.',
      h1: 'Quick Look extension not working, or showing the wrong preview',
      crumb: 'Fix the wrong preview',
      updated: UPDATED,
      answer: `<p>It's almost always one of three things: the app hasn't been opened once, so macOS never registered its extension; the extension is switched off in System Settings; or another installed extension claims the same file type and is winning. A fourth, rarer cause is that macOS gives the file a type you didn't expect, which <code>mdls</code> will show you.</p>`,
      sections: [
        {
          h: '1. Make sure the extension is registered',
          html: `<p>Quick Look extensions live inside their app. macOS registers one when the app is in a normal location and has been opened at least once. Move the app to <code>/Applications</code>, open it, then quit it if you like. Spyglass keeps running from the menu bar, but the extension works either way.</p>
<p>To confirm, list the preview extensions macOS knows about:</p>
<pre><code>pluginkit -m -p com.apple.quicklook.preview</code></pre>
<p>If the app's extension isn't in that list, macOS won't use it. Copies of the app left in Downloads or on a mounted disk image can also confuse registration, so delete stray copies.</p>`,
        },
        {
          h: '2. Check System Settings',
          html: `<p>Extensions can be switched off individually.</p>
<ul>
<li><strong>macOS 15 Sequoia and later:</strong> System Settings, General, Login Items &amp; Extensions. Scroll to Extensions and open Quick Look.</li>
<li><strong>macOS 14 Sonoma:</strong> System Settings, Privacy &amp; Security, Extensions, Quick Look.</li>
</ul>
<p>Turn the extension you want on. If you see two apps that handle the same kind of file, turn one off. The list works per extension, not per file type, so there's no way to say "use app A for Markdown and app B for JSON" when both claim both.</p>`,
        },
        {
          h: '3. Find out what type macOS thinks the file is',
          html: `<p>Extensions sign up for file types, not file extensions. Ask Spotlight what type a file has:</p>
<pre><code>mdls -name kMDItemContentType app.ts</code></pre>
<p>On the Mac we tested, a TypeScript file came back as <code>public.mpeg-2-transport-stream</code>, because <code>.ts</code> is also the extension for MPEG transport stream video. A code previewer that signs up for TypeScript won't see a file macOS believes is video. Plain text files without an extension come back as <code>public.data</code>, and executable scripts as <code>public.unix-executable</code>. Comparing the result with what the extension's documentation claims usually explains a missing preview.</p>`,
        },
        {
          h: '4. Reset Quick Look and Finder',
          html: `<p>Stale results can stick around after you install or remove an extension.</p>
<pre><code>qlmanage -r
qlmanage -r cache
killall Finder</code></pre>
<p>The first command reloads the list of previewers, the second clears thumbnails, and the third relaunches Finder. You can also test a single file outside Finder with <code>qlmanage -p path/to/file</code>, which opens the same preview window Space would.</p>`,
        },
        {
          h: 'Files no extension can take over',
          html: `<p>macOS keeps <code>.txt</code> and <code>.csv</code> for its own preview and doesn't pass them to third-party extensions. Peek's App Store listing names more types it can't handle for the same reason, including <code>.rtf</code>, <code>.html</code> and Office documents. If your problem file is one of those, no extension will change it. For tables, Spyglass does take <code>.tsv</code>, <code>.jsonl</code> and <code>.ndjson</code>.</p>`,
        },
        {
          h: 'If Spyglass is the one not showing',
          html: `<p>Check the steps above first. Two Spyglass-specific causes: a format can be switched off in Spyglass Settings (open it from the menu bar icon), and after the 7-day trial, unlicensed formats show plain text or a short file summary with a note instead of the full preview. Adding a Pro or Drive license under Plan in Settings brings them back. If none of this helps, email <a href="mailto:support@wodiom.com">support@wodiom.com</a> with the output of the <code>mdls</code> command for the file.</p>`,
        },
      ],
      faq: [
        ['Space shows the old preview right after I installed a new extension. Why?', '<p>Usually the app hasn\'t been opened yet, or an older extension for the same type is still on. Open the new app once, then check the Quick Look list in System Settings.</p>'],
        ['Can I choose which extension handles one file type?', '<p>Not directly. macOS settings switch whole extensions on or off. If two extensions overlap, the only choice is which one to turn off.</p>'],
        ['Why does a file preview fine in Finder but not in another app?', '<p>Quick Look works in Finder, on the desktop, in Mail and in many open panels, but some apps draw their own previews. Test with <code>qlmanage -p</code> to see what Quick Look itself shows.</p>'],
      ],
      related: ['quick-look-plugins-not-working-sequoia', 'best-quick-look-extensions-mac', 'quick-look-markdown-mac', 'qlmarkdown'],
    },

    // 4
    {
      slug: 'google-docs-quick-look-mac',
      title: 'See Google Docs in Finder with Quick Look on a Mac',
      description: 'Google Drive for desktop fills Finder with .gdoc and .gsheet files that Quick Look shows as JSON. How to preview the title, owner or the whole document.',
      h1: 'How to preview Google Docs, Sheets and Slides in Finder',
      crumb: 'Google Docs in Quick Look',
      updated: UPDATED,
      answer: `<p>Google Drive for desktop puts a small <code>.gdoc</code>, <code>.gsheet</code> or <code>.gslides</code> file in Finder for each Google document, and Quick Look shows its raw contents: one line of JSON. The free route is to double-click the file, which opens the document in your browser. With Spyglass, Space shows a card with the title, the owner and an open button for free, and the Drive plan ($4 a month) renders Docs, Sheets, Slides and Drawings right in Quick Look.</p>`,
      media: { src: '/spyglass/assets/drive/stub.webp', w: 1200, h: 953, alt: 'Quick Look showing a .gdoc file as one line of JSON: a warning not to edit it, the document ID and an email address', caption: 'Without an extension: the file\'s own contents.' },
      sections: [
        {
          h: 'Why Space shows a line of JSON',
          html: `<p>Google documents don't exist as files on your Mac. The <code>.gdoc</code> in your Drive folder is a pointer that holds a warning not to edit it, the document's ID and the account's email address. Quick Look has nothing else to show, so it shows that. The <a href="/spyglass/guides/what-is-a-gdoc-file/">.gdoc explainer</a> goes through the contents field by field.</p>`,
        },
        {
          h: 'The free route: open it in the browser',
          html: `<p>Double-click the file and Drive for desktop opens the document at docs.google.com in your default browser. That works for every Google file type and costs nothing. The drawback is speed when you're hunting: you open a browser tab per file to find out which "Budget" or "Notes" is the one you want.</p>
<p>Real Office and PDF files stored in Drive are different. They sync as normal files, and macOS's own Quick Look previews them like any other <code>.docx</code> or <code>.pdf</code>.</p>`,
        },
        {
          h: 'Free with Spyglass: a card you can open',
          html: `<p>Spyglass replaces the JSON with a card: the document's title, which Google app it belongs to, the owner and an Open button. It reads everything from the file itself, so it works offline and needs no Google sign-in. The card covers <code>.gdoc</code>, <code>.gsheet</code>, <code>.gslides</code>, <code>.gdraw</code>, <code>.gform</code> and <code>.gsite</code>, plus the <code>.webloc</code> bookmarks some Drive clients write. It stays free after the 7-day trial and doesn't need a license.</p>`,
          media: { src: '/spyglass/assets/drive/card.webp', w: 1200, h: 953, alt: 'The free Spyglass card for a Google Doc: its title, Google Docs, the owner and an Open in Google Docs button' },
        },
        {
          h: 'Drive plan: the document itself',
          html: `<p>On the Drive plan, Spyglass fetches Docs, Sheets, Slides and Drawings from your Drive with read-only access and draws them in Quick Look. The first page also becomes the file's thumbnail in Finder, so icon view shows real covers instead of identical blue icons. Google can't export Forms and Sites, so those keep the free card.</p>
<p>To set it up:</p>
<ol>
<li>Click the Spyglass icon in the menu bar and choose Settings.</li>
<li>Open the Google Drive section and sign in with Google.</li>
<li>Give Spyglass Full Disk Access when it asks, so it can read your Drive folder.</li>
</ol>`,
          media: { src: '/spyglass/assets/drive/doc.webp', w: 1200, h: 953, alt: 'The same file on the Drive plan: the Google Doc itself, with its title, headings and body text, rendered in Quick Look' },
        },
        {
          h: 'What leaves your Mac',
          html: `<p>Format previews and the free card never go online. The Drive plan asks Google for your own documents with read-only access and keeps the sign-in token in your Keychain. Apart from that, Spyglass only checks your license key with Polar and looks for updates on GitHub. There's no Spyglass server.</p>`,
        },
        {
          h: 'Cost',
          html: `<p>The Drive plan is $4 a month, with 7 days free (a card is required for this trial) and cancellation any time from your Polar purchases page. It includes everything in Pro, so every other format preview is unlocked too. If you cancel, Drive files go back to the free card at the end of the paid period. People who bought Spyglass 1.0 get the Drive plan free.</p>`,
        },
      ],
      faq: [
        ['Does the Drive plan need an internet connection?', '<p>Yes, to fetch the document from Google. The free card doesn\'t: it works offline.</p>'],
        ['Can Spyglass change my Google documents?', '<p>No. It asks Google for read-only access, and Quick Look previews can\'t edit files.</p>'],
        ['Why do Forms and Sites only show the card?', '<p>Google doesn\'t offer an export for Forms or Sites, so there\'s nothing to render. The card still shows the title and owner and opens the file.</p>'],
      ],
      related: ['what-is-a-gdoc-file', 'best-quick-look-extensions-mac', 'quick-look-folder-contents-mac', 'quick-look-wrong-preview-fix'],
    },

    // 5
    {
      slug: 'what-is-a-gdoc-file',
      title: 'What is a .gdoc file, and what is inside it?',
      description: 'A .gdoc file is a pointer Google Drive for desktop makes for each Google Doc. What its JSON means, why it is no backup, and how to export the real document.',
      h1: 'What is a .gdoc file?',
      crumb: 'What is a .gdoc file',
      updated: UPDATED,
      answer: `<p>A <code>.gdoc</code> file is a small shortcut that Google Drive for desktop creates for each Google Doc in your Drive. It contains a few lines of JSON with the document's ID and the account's email address, not the text of the document. The document itself lives on Google's servers, and opening the <code>.gdoc</code> opens it in your browser.</p>`,
      sections: [
        {
          h: 'What is inside one',
          html: `<p>Open a <code>.gdoc</code> in a text editor (or press Space on a Mac without an extension) and you'll see something like this:</p>
<pre><code>{"":"WARNING! DO NOT EDIT THIS FILE! ANY CHANGES MADE WILL BE LOST!",
 "doc_id":"1Ypz5VJ4eL_G2T5CJsXjYOU_4HBuF4J0gn0r-dACtmcc",
 "resource_key":"",
 "email":"you@example.com"}</code></pre>
<ul>
<li><code>doc_id</code> is the document's ID, the same string you see in its <code>docs.google.com/document/d/…</code> address.</li>
<li><code>resource_key</code> is used for some shared files and is often empty.</li>
<li><code>email</code> is the address of the Google account the file came from.</li>
</ul>
<p>The warning is literal. Drive for desktop manages these files and can rewrite them, so editing the JSON gains you nothing.</p>`,
        },
        {
          h: 'The other Google file types',
          html: `<p>Each Google app has its own pointer extension. They all work the same way.</p>`,
          table: {
            head: ['Extension', 'Google app'],
            rows: [
              ['<code>.gdoc</code>', 'Google Docs'],
              ['<code>.gsheet</code>', 'Google Sheets'],
              ['<code>.gslides</code>', 'Google Slides'],
              ['<code>.gdraw</code>', 'Google Drawings'],
              ['<code>.gform</code>', 'Google Forms'],
              ['<code>.gsite</code>', 'Google Sites'],
            ],
          },
        },
        {
          h: 'A .gdoc file is not a backup',
          html: `<p>Because the file holds only an ID, copying it to a USB drive, emailing it or keeping it in Time Machine saves a link, not the document. If the document is deleted in Drive, or you lose access to the account, the <code>.gdoc</code> points at nothing.</p>
<p>To keep a real copy:</p>
<ul>
<li>For one document, open it and choose File, Download, then a format such as Microsoft Word (.docx), OpenDocument or PDF.</li>
<li>For everything, use <a href="https://takeout.google.com/">Google Takeout</a>, which exports your Drive as regular files.</li>
</ul>`,
        },
        {
          h: 'Opening one without internet',
          html: `<p>You can't read the document offline from the <code>.gdoc</code> alone, since the text isn't on your Mac. What you can see offline is what the file names: its title (the file name), the account email and the document ID.</p>
<p>On a Mac, Spyglass turns that into a readable card in Quick Look: title, Google app, owner and an Open button. The card is free and works offline. With the Drive plan, Spyglass fetches the document itself when you're online and draws it in Quick Look. More on that in <a href="/spyglass/guides/google-docs-quick-look-mac/">previewing Google Docs in Finder</a>.</p>`,
          media: { src: '/spyglass/assets/drive/card.webp', w: 1200, h: 953, alt: 'The free Spyglass card for a .gdoc file: the title, Google Docs, the owner and an Open in Google Docs button' },
        },
        {
          h: 'Converting a .gdoc to Word or PDF',
          html: `<p>There's no converter that works on the <code>.gdoc</code> file itself, because there's no content in it to convert. Every route goes through Google: open the document, then File, Download. Word, Pages and LibreOffice can't open a <code>.gdoc</code> directly; to them it's a short text file of JSON.</p>`,
        },
      ],
      faq: [
        ['Can I delete .gdoc files to free up space?', '<p>There\'s no space to gain: each one is a few hundred bytes. The documents themselves take up no room on your Mac.</p>'],
        ['Why does my .gdoc show JSON when I press Space?', '<p>Quick Look shows the file\'s contents, and the contents are JSON. An extension such as Spyglass shows a card or the document instead.</p>'],
        ['Is a .gdoc file safe to open?', '<p>Yes. It\'s plain text with an ID and an email address, and opening it just opens the document in your browser.</p>'],
      ],
      related: ['google-docs-quick-look-mac', 'best-quick-look-extensions-mac', 'quick-look-json-yaml-mac', 'quick-look-wrong-preview-fix'],
    },

    // 6
    {
      slug: 'quick-look-markdown-mac',
      title: 'Preview Markdown files in Finder with Quick Look',
      description: 'macOS shows .md files as raw text when you press Space. How to get rendered Markdown with tables, Mermaid, math and local images in Quick Look, free or paid.',
      h1: 'How to see rendered Markdown in Quick Look on a Mac',
      crumb: 'Markdown in Quick Look',
      updated: UPDATED,
      answer: `<p>Out of the box, Quick Look shows a <code>.md</code> file as raw text with the pound signs and asterisks still in it. To see headings, tables and images you need a Quick Look extension. QLMarkdown is free, notarized and well maintained. Spyglass renders Markdown the way GitHub does, including alerts, math, Mermaid diagrams and images stored next to the file, and also covers code, JSON, notebooks and archives.</p>`,
      media: shot('markdown', 'A project README rendered in Quick Look, with a note callout, a formats table, a Mermaid flowchart, a formula and a contents sidebar', 'A README in Spyglass: an alert, a table, a Mermaid chart and a formula.'),
      sections: [
        {
          h: 'The free option: QLMarkdown',
          html: `<p><a href="https://github.com/sbarex/QLMarkdown">QLMarkdown</a> is open source (GPL-3.0), notarized and runs on macOS 12 and later. Install it with Homebrew, then open the app once:</p>
<pre><code>brew install --cask qlmarkdown</code></pre>
<p>It uses GitHub's <code>cmark-gfm</code> library with extras: GitHub alerts, MathJax, Mermaid, emoji shortcodes, wikilinks, themes and custom CSS. It also previews R Markdown, Quarto and TextBundle. If Markdown is the only format you care about, start here. The <a href="/spyglass/vs/qlmarkdown/">QLMarkdown comparison</a> lists where it does more than Spyglass.</p>`,
        },
        {
          h: 'What Spyglass renders',
          html: `<p>Spyglass handles <code>.md</code>, <code>.markdown</code> and <code>.mdx</code>. A file like this:</p>
<pre><code>&gt; [!WARNING]
&gt; Run the migration before deploying.

- [x] Write the schema
- [ ] Backfill old rows

The distance is $d = r\\theta$.

\`\`\`mermaid
graph LR
  App --&gt; API --&gt; DB
\`\`\`</code></pre>
<p>comes out as a yellow warning callout, a checklist with real checkboxes, typeset math and a drawn flowchart. Tables, footnotes and syntax-highlighted code blocks work too, and the preview follows your Mac's light or dark appearance unless you pin one in Settings.</p>`,
        },
        {
          h: 'Images that don\'t show up',
          html: `<p>Quick Look extensions run in a sandbox, so many can't read the image files a README points to. Glance's README says plainly that local images aren't loaded, and QLMarkdown works around it by embedding each image into the page. Spyglass reads images that sit next to the Markdown file, such as <code>![](docs/screenshot.png)</code>, and shows them.</p>
<p>Images linked from the web are a different case. Spyglass's format previews never go online, so an <code>https://</code> image or a remote badge won't load. That's the trade for previews that can't leak what you're reading.</p>`,
        },
        {
          h: 'Keep the preview open while you write',
          html: `<p>A Spyglass preview redraws every time the file is saved. Open the Quick Look window, pin it beside your editor (Vim, VS Code, BBEdit, anything) and you have a live rendered view without a Markdown app. This is handy for checking a Mermaid diagram or a table that's easy to break with one missing pipe.</p>`,
        },
        {
          h: 'Which one to choose',
          html: `<ul>
<li>Only Markdown, and you want themes or custom CSS: QLMarkdown.</li>
<li>Obsidian-style <code>[[wikilinks]]</code> or emoji shortcodes: QLMarkdown supports both; Spyglass doesn't.</li>
<li>Markdown plus code, JSON, notebooks, zips or Google Drive files from one extension: Spyglass. It's free for 7 days, then $12 once.</li>
</ul>
<p>Don't run both for Markdown. macOS uses one extension per file type, so one of them would silently lose. If <code>.md</code> files still look like raw text after installing either, see <a href="/spyglass/guides/quick-look-wrong-preview-fix/">fixing the wrong preview</a>.</p>`,
        },
      ],
      faq: [
        ['Can Quick Look render Markdown without installing anything?', '<p>No. macOS shows Markdown as plain text. You need an app that ships a Quick Look extension.</p>'],
        ['Does Spyglass render Mermaid diagrams?', '<p>Yes. Fenced code blocks marked <code>mermaid</code> are drawn as diagrams, offline.</p>'],
        ['Why are my README badges missing?', '<p>Badges are usually remote images. Spyglass previews don\'t load anything from the internet, so they stay blank. Local images next to the file do show.</p>'],
      ],
      related: ['qlmarkdown', 'quick-look-syntax-highlighting-mac', 'best-quick-look-extensions-mac', 'quick-look-wrong-preview-fix'],
    },

    // 7
    {
      slug: 'quick-look-syntax-highlighting-mac',
      title: 'Syntax highlighting in Quick Look for source code',
      description: 'Make Quick Look show Python, Swift, Go or shell scripts with syntax highlighting and line numbers on a Mac, plus colored previews of .diff and .patch files.',
      h1: 'Add syntax highlighting to Quick Look on your Mac',
      crumb: 'Code highlighting in Quick Look',
      updated: UPDATED,
      answer: `<p>Quick Look shows source files that macOS recognizes as text in plain monospaced type, and some, like scripts without an extension, as just an icon. For colors and line numbers, install an extension. Syntax Highlight is free, notarized and covers most languages. Spyglass highlights about 190 languages, recognizes executable scripts by their shebang line, and also shows diffs, JSON, notebooks and archives.</p>`,
      media: shot('code', 'A Swift source file with syntax highlighting and line numbers in Quick Look'),
      sections: [
        {
          h: 'The free option: Syntax Highlight',
          html: `<p><a href="https://github.com/sbarex/SourceCodeSyntaxHighlight">Syntax Highlight</a> (by the author of QLMarkdown) wraps the long-running Highlight library in a Quick Look extension. It runs on macOS 12 and later and the download is signed and notarized.</p>
<pre><code>brew install --cask syntax-highlight</code></pre>
<p>Open the app once to register the extension and pick a theme. If highlighted code is the only thing you're missing, it's a solid choice.</p>`,
        },
        {
          h: 'What Spyglass does with code',
          html: `<p>Spyglass uses highlight.js for about 190 languages, from Swift, Python, TypeScript, Go and Rust to SQL, Lua and AppleScript, with line numbers down the side. Settings has a code font size slider and a theme setting (light, dark or match the system), which is useful on a big external display where the default size feels small.</p>
<p>Two cases most previewers miss:</p>
<ul>
<li><strong>Scripts without an extension.</strong> A file named <code>deploy</code> that starts with <code>#!/usr/bin/env python3</code> is highlighted as Python, and one starting with <code>#!/bin/bash</code> as shell. macOS only hands these to an extension when the file is executable, so run <code>chmod +x deploy</code> if it shows an icon instead.</li>
<li><strong>Makefiles.</strong> Files named <code>Makefile</code> or <code>GNUmakefile</code>, and <code>.mk</code> files, are highlighted as Make.</li>
</ul>`,
        },
        {
          h: 'Diffs and patches',
          html: `<p>A <code>.diff</code> or <code>.patch</code> file is code too, and reading one as plain text is slow. In Terminal, git can summarize a patch without applying it:</p>
<pre><code>git apply --stat change.patch</code></pre>
<p>That lists the files it touches and the line counts. Spyglass shows the patch itself: colored hunks, a tab for each changed file, and badges for files that were renamed, added or deleted. It's a quick way to check what a patch from an email or a bug report does before you apply it.</p>`,
          media: shot('diff', 'A git patch in Quick Look with a tab for each changed file, a Renamed badge, and removed and added lines in red and green'),
        },
        {
          h: 'Config files count as code',
          html: `<p>JSON, YAML, TOML, XML and property lists get their own handling in Spyglass: minified JSON is reformatted, binary plists are shown as XML. The <a href="/spyglass/guides/quick-look-json-yaml-mac/">JSON and YAML guide</a> and the <a href="/spyglass/guides/view-plist-file-mac/">plist guide</a> cover those.</p>`,
        },
        {
          h: 'Cost and overlap',
          html: `<p>Spyglass is free for 7 days, then $12 once for all your Macs. Both Spyglass and Syntax Highlight claim source code types, and macOS uses one extension per type, so keep one of them switched on for code. Plain text files with no extension at all (a <code>LICENSE</code>, say) are a separate problem that neither solves; QLStephenSwift is the free fix, as the <a href="/spyglass/guides/quick-look-plugins-not-working-sequoia/">Sequoia guide</a> explains.</p>`,
        },
      ],
      faq: [
        ['How many languages does Spyglass highlight?', '<p>About 190, the set highlight.js supports, with the language picked from the file name, extension or shebang line.</p>'],
        ['Why does my shell script show an icon instead of code?', '<p>If it has no extension and isn\'t executable, macOS treats it as generic data and won\'t pass it to a code previewer. Make it executable with <code>chmod +x</code>, or give it a <code>.sh</code> extension.</p>'],
        ['Can I change the font size of code previews?', '<p>In Spyglass, yes: Settings, Appearance has a code font size slider.</p>'],
      ],
      related: ['quick-look-json-yaml-mac', 'quick-look-markdown-mac', 'best-quick-look-extensions-mac', 'peek'],
    },

    // 8
    {
      slug: 'quick-look-json-yaml-mac',
      title: 'Format JSON and YAML in Quick Look without an app',
      description: 'Quick Look shows minified JSON as one long line. Read JSON, YAML, TOML and JSON Lines on a Mac with built-in Terminal tools or a formatted Space preview.',
      h1: 'Readable JSON, YAML and TOML in Quick Look',
      crumb: 'JSON and YAML in Quick Look',
      updated: UPDATED,
      answer: `<p>Quick Look shows JSON as plain text, so a minified API response is a single line that runs off the window. For free, Terminal can pretty-print it: <code>jq . response.json</code> works on recent macOS versions with no install. Spyglass formats minified JSON in Quick Look with its keys in their original order, highlights YAML, TOML and XML, and opens JSON Lines and TSV files as sortable tables.</p>`,
      media: shot('json', 'A minified API response for an order, laid out as indented, highlighted JSON with line numbers in Quick Look'),
      sections: [
        {
          h: 'Free: format JSON in Terminal',
          html: `<p>Recent macOS versions include <code>jq</code> at <code>/usr/bin/jq</code>. It indents, colors and filters:</p>
<pre><code>jq . response.json
jq '.items[0]' response.json
jq 'keys' response.json</code></pre>
<p>If you have the Command Line Tools installed, Python's formatter works too: <code>python3 -m json.tool response.json</code>.</p>
<p><code>plutil -p response.json</code> also reads JSON, but watch out: it prints dictionaries with their keys sorted alphabetically, not in the order the file has them. That's fine for a quick look and confusing when you're comparing against an API's documentation.</p>`,
        },
        {
          h: 'JSON in Quick Look with Spyglass',
          html: `<p>Press Space on a <code>.json</code> file and minified JSON comes out indented, highlighted and line-numbered, with keys in the order the file stores them. Because the preview redraws when the file is saved, you can leave it open while a script rewrites the file and watch the result change.</p>`,
        },
        {
          h: 'YAML, TOML and XML',
          html: `<p>Spyglass highlights <code>.yaml</code>, <code>.toml</code> and <code>.xml</code> files with line numbers, which makes indentation mistakes in a Kubernetes manifest or a <code>docker-compose.yml</code> easier to spot. A <code>Cargo.toml</code> or <code>pyproject.toml</code> reads like code instead of a wall of text.</p>
<p>To query YAML in Terminal the way <code>jq</code> queries JSON, most people install <code>yq</code> from Homebrew.</p>`,
        },
        {
          h: 'JSON Lines, NDJSON and TSV as tables',
          html: `<p>Log exports and data dumps often use one JSON object per line. Spyglass opens <code>.jsonl</code> and <code>.ndjson</code> files as a table with one column per key, and <code>.tsv</code> files the same way. Click a column header to sort. It reads up to the first 10,000 rows, which is plenty for checking the shape of a file before loading it somewhere.</p>
<p>The Terminal version for a quick count and a peek at one record:</p>
<pre><code>wc -l events.jsonl
head -1 events.jsonl | jq .</code></pre>
<p><code>.csv</code> is the exception. macOS keeps CSV for its own preview, so no extension can turn it into a sortable table.</p>`,
          media: shot('jsonl', 'A JSON Lines event log shown in Quick Look as a table with one column per key'),
        },
        {
          h: 'Old JSON plugins',
          html: `<p>If you used QuickLookJSON or a similar <code>.qlgenerator</code>, it stopped working on macOS 15 Sequoia, and Homebrew disabled the <code>quicklook-json</code> cask on December 23, 2025. Spyglass is a modern extension, so it runs on Sonoma, Sequoia, Tahoe and later. It's free for 7 days, then $12 once.</p>`,
        },
      ],
      faq: [
        ['Does Spyglass change the JSON file?', '<p>No. It only formats the preview. The file on disk stays exactly as it was.</p>'],
        ['Why does plutil show my keys in a different order?', '<p><code>plutil -p</code> sorts dictionary keys. Use <code>jq .</code> or Spyglass to see them in the file\'s own order.</p>'],
        ['Can Quick Look show a CSV file as a table?', '<p>Not with a third-party extension: macOS reserves CSV. Save the data as TSV and Spyglass shows it as a sortable table.</p>'],
      ],
      related: ['view-plist-file-mac', 'quick-look-syntax-highlighting-mac', 'preview-sqlite-database-mac', 'best-quick-look-extensions-mac'],
    },

    // 9
    {
      slug: 'view-plist-file-mac',
      title: 'Open a plist file on a Mac without Xcode',
      description: 'Read XML and binary .plist files and .mobileconfig profiles on a Mac with plutil, defaults and Quick Look, without installing Xcode or uploading to a website.',
      h1: 'How to open and read a .plist file on a Mac',
      crumb: 'Read a plist file',
      updated: UPDATED,
      answer: `<p>You don't need Xcode. In Terminal, <code>plutil -p file.plist</code> prints any property list, XML or binary, in a readable form, and <code>plutil -convert xml1 -o - file.plist</code> prints it as XML without touching the file. An XML plist also opens in any text editor. Spyglass shows plists in Quick Look with highlighting, displays binary ones as XML, and unwraps signed configuration profiles.</p>`,
      sections: [
        {
          h: 'XML or binary? Check first',
          html: `<p>Property lists come in two common formats. XML plists are text. Binary plists (they start with <code>bplist</code>) look like garbage in a text editor. The <code>file</code> command tells you which one you have:</p>
<pre><code>file ~/Library/Preferences/com.apple.finder.plist</code></pre>
<p>It prints <code>Apple binary property list</code> or <code>XML 1.0 document text</code>. <code>plutil -lint file.plist</code> checks that the file is valid either way.</p>`,
        },
        {
          h: 'Read it in Terminal',
          html: `<p><code>plutil</code> ships with macOS and reads both formats.</p>
<pre><code>plutil -p Info.plist
plutil -convert xml1 -o - Info.plist
plutil -convert xml1 -o ~/Desktop/Info-copy.plist Info.plist</code></pre>
<p>The first prints a compact <code>"key" =&gt; value</code> view, with dictionary keys sorted. The second prints XML to the screen. The third writes an XML copy you can open in a text editor. Leave out <code>-o</code> and <code>plutil -convert</code> rewrites the original file in place, which you usually don't want for a file an app depends on.</p>
<p>For app preferences, <code>defaults read com.apple.finder</code> prints a whole preference domain, and <code>defaults read com.apple.finder ShowPathbar</code> prints a single key.</p>`,
        },
        {
          h: 'In Quick Look',
          html: `<p>macOS's own text previewer handles property lists. On the current macOS release we tested, it showed a small binary plist as XML text, though without highlighting. We haven't checked every older release, so if you see unreadable bytes on yours, use <code>plutil</code>.</p>
<p>Spyglass takes over <code>.plist</code> files (including the entitlements files in Xcode projects) and shows them highlighted with line numbers. Binary plists are converted to XML for the preview, and the file itself is left alone. Spyglass also previews whole app bundles: press Space on an <code>.app</code> and you get its version, bundle ID, minimum macOS, signature and entitlements, which saves digging through <code>Contents/Info.plist</code> by hand.</p>`,
          media: shot('app', 'Calculator.app details in Quick Look: bundle ID, version, minimum macOS, code signing and entitlements', 'Pressing Space on an app shows what its Info.plist and signature say.'),
        },
        {
          h: 'Configuration profiles (.mobileconfig)',
          html: `<p>A <code>.mobileconfig</code> is a plist, but signed profiles wrap it in a CMS signature, so it opens as binary. To see the payload in Terminal:</p>
<pre><code>security cms -D -i profile.mobileconfig</code></pre>
<p>That prints the XML inside. Spyglass does the same unwrapping in Quick Look, so you can read what a profile from an MDM, a VPN provider or a school will set before you double-click it and System Settings offers to install it.</p>`,
        },
        {
          h: 'Editing a plist',
          html: `<p>Quick Look and <code>plutil -p</code> are read-only. To edit, convert a copy to XML and use a text editor, then validate with <code>plutil -lint</code>, or change single values with <code>defaults write</code> or <code>plutil -replace</code>. Xcode's plist editor is the graphical option if you already have it. Avoid online plist viewers for anything from your own Library: preferences can hold account names, paths and tokens.</p>`,
        },
      ],
      faq: [
        ['How do I convert a binary plist to XML?', '<p>Run <code>plutil -convert xml1 -o out.plist in.plist</code>. It writes an XML copy and leaves the original binary file alone.</p>'],
        ['Is it safe to edit a plist in TextEdit?', '<p>For an XML plist, yes, if you keep it valid. Run <code>plutil -lint</code> afterwards, and quit the app that owns the file first so it doesn\'t overwrite your change.</p>'],
        ['Can Spyglass edit plists?', '<p>No. Quick Look previews are read-only. Spyglass shows the content, including binary plists as XML.</p>'],
      ],
      related: ['quick-look-json-yaml-mac', 'quick-look-syntax-highlighting-mac', 'view-zip-contents-without-extracting-mac', 'best-quick-look-extensions-mac'],
    },

    // 10
    {
      slug: 'view-zip-contents-without-extracting-mac',
      title: 'See what is inside a zip on a Mac without unzipping',
      description: 'List the files in a zip, tar.gz or ISO on a Mac without extracting it, with built-in Terminal commands or a file tree in Quick Look. Covers .jar and .whl too.',
      h1: 'View zip, tar and ISO contents without extracting on a Mac',
      crumb: 'Look inside a zip',
      updated: UPDATED,
      answer: `<p>Without an extension, Quick Look shows a zip as an icon with its name and size. Terminal can list the contents for free: <code>unzip -l file.zip</code> for zips and <code>tar -tvf file.tar.gz</code> for tarballs, and the macOS <code>tar</code> lists ISO images too. Spyglass shows the file tree in Quick Look, with sizes and dates, for zip, tar, gz, bz2, xz and ISO files and packages like <code>.jar</code> and <code>.whl</code>. It doesn't open RAR or 7z; BetterZip's free extension does.</p>`,
      media: shot('archive', 'The file tree inside a zip archive in Quick Look, with sizes and dates, listed without extracting it'),
      sections: [
        {
          h: 'Built-in Terminal commands',
          html: `<pre><code>unzip -l download.zip
zipinfo download.zip
tar -tvf release.tar.gz
tar -tvf installer.iso
gzip -l backup.sql.gz</code></pre>
<p><code>unzip -l</code> prints each file with its size and date. <code>zipinfo</code> adds permissions and compression. The macOS <code>tar</code> is bsdtar, which reads gzip, bzip2 and xz tarballs and ISO 9660 images, so the same command covers all of them. A single <code>.gz</code> file that isn't a tarball holds just one file; <code>gzip -l</code> shows its name and uncompressed size.</p>`,
        },
        {
          h: 'Disk images',
          html: `<p>For an <code>.iso</code> or <code>.dmg</code>, you can also mount it read-only and browse it in Finder:</p>
<pre><code>hdiutil attach -readonly installer.iso</code></pre>
<p>Eject it from the Finder sidebar when you're done. Mounting is heavier than listing, and more than you need when you only want to see what's inside.</p>`,
        },
        {
          h: 'A file tree in Quick Look',
          html: `<p>With Spyglass, press Space on an archive and you get the folders and files inside it as a tree, with each file's size and date. Nothing is extracted to disk. It reads <code>.zip</code>, <code>.tar</code>, <code>.gz</code>, <code>.bz2</code>, <code>.xz</code> and <code>.iso</code>, and marks encrypted zip entries with a lock (zip encryption hides the contents, not the file names).</p>
<p>That's the fast way to answer the usual questions: did the download include the README, is this a folder or a pile of loose files, how big will it be once unpacked, is there an <code>.app</code> or a script inside that I didn't expect.</p>`,
        },
        {
          h: 'Packages are archives too',
          html: `<p>Many package formats are zips with a manifest. Spyglass lists the files inside Java <code>.jar</code>, Android <code>.apk</code>, Python <code>.whl</code>, NuGet <code>.nupkg</code>, VS Code <code>.vsix</code> and Firefox <code>.xpi</code> files, and puts the package name and version on top. That tells you which version of a wheel you downloaded without installing it or reading its file name closely.</p>`,
          media: shot('package', 'A Java .jar in Quick Look with its manifest details, including title and version, above the folders inside it'),
        },
        {
          h: 'RAR, 7z and other formats',
          html: `<p>Spyglass 2.1.0 doesn't read RAR, 7z or CAB. <a href="https://macitbetter.com/library/betterzip/docs/quick-look-extension/">BetterZip's Quick Look extension</a> does, along with many older formats, and works without a BetterZip license. If most of your archives are RAR or 7z, that's the better tool for them. For apps and installers, see what Spyglass shows for <code>.app</code>, <code>.pkg</code> and <code>.dmg</code> on the <a href="/spyglass/">Spyglass page</a>. Folders get a similar list, covered in the <a href="/spyglass/guides/quick-look-folder-contents-mac/">folder guide</a>.</p>`,
        },
      ],
      faq: [
        ['Does previewing a zip extract it?', '<p>No. Spyglass reads the archive\'s table of contents and shows it. Nothing is written to disk, and nothing inside runs.</p>'],
        ['Can I see inside a password-protected zip?', '<p>Usually you can see the file names, since standard zip encryption only covers file contents. Spyglass marks encrypted entries with a lock.</p>'],
        ['How do I list a .7z file on a Mac?', '<p>macOS has no built-in 7z tool. Install <code>sevenzip</code> with Homebrew and run <code>7zz l file.7z</code>, or use BetterZip\'s Quick Look extension.</p>'],
      ],
      related: ['quick-look-folder-contents-mac', 'best-quick-look-extensions-mac', 'preview-sqlite-database-mac', 'glance'],
    },

    // 11
    {
      slug: 'open-ipynb-file-mac-without-jupyter',
      title: 'Open an .ipynb notebook on a Mac without Jupyter',
      description: 'View a Jupyter notebook\'s code, plots and saved outputs on a Mac without installing Jupyter or uploading it: VS Code, GitHub, nbviewer and Quick Look compared.',
      h1: 'How to view a Jupyter notebook on a Mac without Jupyter',
      crumb: 'Open an .ipynb file',
      updated: UPDATED,
      answer: `<p>An <code>.ipynb</code> file is JSON that stores each cell's source and the outputs from the last run, so reading it doesn't need Jupyter or Python. VS Code opens notebooks in its notebook view for free. GitHub and nbviewer.org render notebooks that are online. To read one locally without opening an editor or uploading anything, Spyglass shows it in Quick Look with Markdown cells, highlighted code, plots, tables, LaTeX and tracebacks, and runs nothing.</p>`,
      media: shot('notebook', 'A Jupyter notebook on harbor water temperature in Quick Look, with an equation, Python cells, their output and a chart'),
      sections: [
        {
          h: 'What is inside a notebook file',
          html: `<p>A notebook is a JSON document with a list of cells. Code cells keep their outputs: printed text, HTML tables and plots stored as base64 PNG images. That's why a notebook with charts can be several megabytes, and why you can see the charts later without running anything, as long as whoever saved it didn't clear the outputs.</p>
<p>You can poke at the structure with <code>jq</code>, which recent macOS versions include:</p>
<pre><code>jq '.cells | length' analysis.ipynb
jq -r '.cells[] | select(.cell_type == "markdown") | .source | join("")' analysis.ipynb</code></pre>
<p>The first counts cells, the second prints the Markdown text. Fine for a quick check, not for reading results.</p>`,
        },
        {
          h: 'Free: VS Code',
          html: `<p><a href="https://code.visualstudio.com/">VS Code</a> opens <code>.ipynb</code> files in a notebook editor that shows cells and saved outputs. Running cells needs Python and the Jupyter extension, but reading doesn't. It's the best free choice if you'll want to edit or run the notebook afterwards.</p>`,
        },
        {
          h: 'Free: GitHub, nbviewer and Colab',
          html: `<p>GitHub renders notebooks in a repository when you click them. <a href="https://nbviewer.org/">nbviewer.org</a> renders any notebook at a public URL. Google Colab can open a notebook you upload. All three need the file online, which rules them out for a notebook with client data, credentials in a cell, or work you aren't ready to share.</p>`,
        },
        {
          h: 'In Quick Look with Spyglass',
          html: `<p>Select the notebook in Finder and press Space. Spyglass draws Markdown cells as formatted text (including LaTeX equations), code cells with syntax highlighting, and outputs below them: text, HTML tables, plots, and error tracebacks in color, the way Jupyter shows them. It all happens on your Mac and nothing is executed, so it's safe on a notebook you received from someone else.</p>
<p>A few limits worth knowing. You see what was saved, so a notebook saved with outputs cleared shows code only. Very large notebooks are cut off after a cell limit, and once the image budget is used up, further images become placeholders. Older nbformat 3 files are read as far as they map onto the current format.</p>`,
        },
        {
          h: 'Which to use',
          html: `<ul>
<li>You want to run or edit it: VS Code, or JupyterLab if you already have it.</li>
<li>It's already public on GitHub: click it there.</li>
<li>You want to check what's in a folder of notebooks, quickly and privately: Quick Look with Spyglass, using the arrow keys to move between files.</li>
</ul>
<p>Spyglass is free for 7 days, then $12 once, and the same install covers Python scripts, CSV-like TSV data, JSON and the zips notebooks often arrive in.</p>`,
        },
      ],
      faq: [
        ['Will previewing a notebook run its code?', '<p>No. Spyglass only reads the saved cells and outputs. No kernel starts and nothing executes.</p>'],
        ['Do I need Python installed to view an .ipynb file?', '<p>No. Viewing reads the JSON in the file. You only need Python to run cells.</p>'],
        ['Why don\'t I see any plots?', '<p>The notebook was probably saved with its outputs cleared, or before the cells were run. Plots only exist in the file if they were saved.</p>'],
      ],
      related: ['quick-look-syntax-highlighting-mac', 'quick-look-markdown-mac', 'quick-look-json-yaml-mac', 'glance'],
    },

    // 12
    {
      slug: 'quick-look-folder-contents-mac',
      title: 'Quick Look a folder to see the files inside',
      description: 'Pressing Space on a folder shows only its icon, item count and size. How to list what is inside on a Mac with Finder views, Terminal or a Quick Look preview.',
      h1: 'See a folder\'s contents in Quick Look',
      crumb: 'Folder contents in Quick Look',
      updated: UPDATED,
      answer: `<p>By default, pressing Space on a folder shows its icon with the item count and size, not the files inside. Finder's column view and Terminal's <code>ls</code> show contents for free. Spyglass makes Quick Look show a Finder-style list of what's in the folder, with icons, the number of items and the total size, so you can step through folders with the arrow keys without opening each one.</p>`,
      media: shot('folder', 'A project folder in Quick Look as a Finder-style list with icons, its item count and total size'),
      sections: [
        {
          h: 'Free ways to peek into a folder',
          html: `<ul>
<li><strong>Column view</strong> (<kbd>⌘3</kbd>): selecting a folder shows its contents in the next column. Closest to a preview without opening anything.</li>
<li><strong>Preview pane</strong> (View, Show Preview, <kbd>⇧⌘P</kbd>): shows the selected folder's size and item count.</li>
<li><strong>Get Info</strong> (<kbd>⌘I</kbd>): size, item count and dates in a separate window.</li>
<li><strong>Status bar</strong> (View, Show Status Bar): item count for the current folder.</li>
</ul>
<p>In Terminal:</p>
<pre><code>ls -lhA ~/Downloads/project
du -sh ~/Downloads/project
find ~/Downloads/project -type f | wc -l</code></pre>
<p>The first lists everything directly inside, hidden files included. The second gives the total size, the third counts every file at any depth.</p>`,
        },
        {
          h: 'What Spyglass shows',
          html: `<p>Press Space on a folder and Spyglass shows its icon, name, item count and total size above a list of what's directly inside. The list looks like Finder's: folders first, then files by name with numbers in natural order (so "File 2" comes before "File 10"), and columns for size, kind and date that you can click to sort. Subfolders show how many items they hold.</p>
<p>The total size is added up in the background and fills in when it's ready. On a huge folder or a slow network volume, Spyglass stops counting after about a second, or when it meets a folder it can't read, and says the size is at least the number shown. Lists are capped at 5,000 items, enough for any folder you'd browse by eye.</p>`,
        },
        {
          h: 'Where this is handy',
          html: `<ul>
<li>Sorting through Downloads: step down a list of folders with the arrow keys while Quick Look stays open, and see which unzipped download is which.</li>
<li>Checking a project or a photo import before you move it: how many files, how big.</li>
<li>Comparing two backup folders by item count and size without opening either.</li>
</ul>
<p>Archives get the same kind of listing without extracting them; see <a href="/spyglass/guides/view-zip-contents-without-extracting-mac/">looking inside a zip</a>.</p>`,
        },
        {
          h: 'Privacy and limits',
          html: `<p>Spyglass reads the folder listing on your Mac and sends nothing anywhere. It shows visible items only, the same ones Finder shows by default, so dotfiles are left out; use <code>ls -A</code> when you need them. Packages that Finder treats as single files, such as apps, appear as one item with their size.</p>
<p>Folder previews are part of Pro: free for 7 days, then $12 once. If you don't need more than the count and size, the built-in preview already gives you those.</p>`,
        },
      ],
      faq: [
        ['Does Quick Look show hidden files in a folder?', '<p>Spyglass lists visible items, like Finder. For dotfiles use <code>ls -A</code> in Terminal, or press <kbd>⇧⌘.</kbd> in Finder to show hidden files.</p>'],
        ['Does it work on network drives?', '<p>Yes. Reading is time-limited on slow volumes, so you see what was read in that time and a size marked as a minimum.</p>'],
        ['Can I preview several folders at once?', '<p>Select them all and press Space, then use the arrow keys to move between them in the Quick Look window.</p>'],
      ],
      related: ['view-zip-contents-without-extracting-mac', 'best-quick-look-extensions-mac', 'preview-sqlite-database-mac', 'google-docs-quick-look-mac'],
    },

    // 13
    {
      slug: 'preview-sqlite-database-mac',
      title: 'Peek inside a SQLite database on a Mac, no app needed',
      description: 'See the tables, columns and rows in a .sqlite or .db file on a Mac with the built-in sqlite3 tool, or a read-only Quick Look preview that never writes to it.',
      h1: 'Preview a SQLite database on a Mac',
      crumb: 'Preview a SQLite file',
      updated: UPDATED,
      answer: `<p>macOS includes the <code>sqlite3</code> command, so <code>sqlite3 -readonly app.db .tables</code> lists the tables in any SQLite file for free. For a look without typing queries, Spyglass shows every table and view in Quick Look, with column types and the first 500 rows of each. It opens the file read-only and never writes beside it, so it's safe on a database an app is using.</p>`,
      media: shot('sqlite', 'A SQLite database in Quick Look with its tables and a view listed in a sidebar and the customers table shown as a grid'),
      sections: [
        {
          h: 'Is it SQLite at all?',
          html: `<p>Lots of formats use <code>.db</code>. Check the file before anything else:</p>
<pre><code>file cache.db</code></pre>
<p>A SQLite file prints <code>SQLite 3.x database</code>. Every SQLite file starts with the bytes "SQLite format 3", and that's also how Spyglass decides whether to show a <code>.db</code> file as a database. Encrypted databases (SQLCipher, for example) don't start with that header, so neither <code>sqlite3</code> nor a preview can read them without the key.</p>`,
        },
        {
          h: 'Free: sqlite3 in Terminal',
          html: `<pre><code>sqlite3 -readonly app.db .tables
sqlite3 -readonly app.db '.schema users'
sqlite3 -readonly -box app.db 'SELECT * FROM users LIMIT 10'</code></pre>
<p><code>-readonly</code> makes sure you can't change anything by accident. <code>-box</code> draws results as a neat table. Inside the interactive shell, <code>.tables</code>, <code>.schema</code> and <code>.mode box</code> do the same, and <code>.quit</code> leaves.</p>`,
        },
        {
          h: 'In Quick Look with Spyglass',
          html: `<p>Press Space on a <code>.sqlite</code> or <code>.db</code> file. A sidebar lists every table and view, and the selected one appears as a grid with its column names and types. Each table shows its first 500 rows, and very long text values are shortened for display. That answers most "what's in here" questions: is this the right export, did the migration add the column, does this cache hold anything useful.</p>`,
        },
        {
          h: 'Safe on live databases',
          html: `<p>Spyglass opens the database in SQLite's immutable read-only mode. It takes no locks and never creates the <code>-wal</code> or <code>-shm</code> files SQLite normally adds, so previewing a database an app has open won't block or disturb it.</p>
<p>One consequence: in a database using write-ahead logging, changes the app hasn't checkpointed yet live in the <code>-wal</code> file, and the preview shows the database as of its last checkpoint. If very recent rows are missing, that's why.</p>`,
        },
        {
          h: 'When you need a real database browser',
          html: `<p>To run queries, edit rows, or export to CSV, use a full app. <a href="https://sqlitebrowser.org/">DB Browser for SQLite</a> is free and open source. Quick Look is for looking; Spyglass is free for 7 days, then $12 once, and the same install covers JSON Lines and TSV exports as sortable tables.</p>`,
        },
      ],
      faq: [
        ['Can previewing a SQLite file corrupt it?', '<p>Not with Spyglass. It opens the file read-only and immutable, takes no locks and writes nothing next to it.</p>'],
        ['Why doesn\'t the preview show rows the app just wrote?', '<p>They\'re probably still in the write-ahead log. The preview shows the database as of its last checkpoint.</p>'],
        ['Is sqlite3 really built into macOS?', '<p>Yes. It\'s at <code>/usr/bin/sqlite3</code>, no install needed.</p>'],
      ],
      related: ['quick-look-json-yaml-mac', 'quick-look-folder-contents-mac', 'view-zip-contents-without-extracting-mac', 'best-quick-look-extensions-mac'],
    },
  ],

  vs: [
    // 14
    {
      slug: 'peek',
      title: 'Spyglass vs Peek: two Quick Look extensions compared',
      description: 'Peek is a $7.99 Quick Look extension for Markdown and code with search and themes. Spyglass adds archives, SQLite, notebooks, apps and Google Drive files.',
      h1: 'Spyglass vs Peek',
      crumb: 'Spyglass vs Peek',
      updated: UPDATED,
      answer: `<p>Peek is a $7.99 Mac App Store extension focused on text: Markdown and source code with search, jump to line and over 70 themes. Its latest listed version, 2.6.4, is from April 2022. Spyglass covers the files Peek doesn't list, such as archives, SQLite, notebooks, apps, folders and Google Drive files, for $12 once after a 7-day trial. For Markdown and code alone, Peek is cheaper and has more reading tools.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>Facts for Peek come from its App Store listing and website. Spyglass is version 2.1.0.</p>`,
          table: {
            head: ['', 'Peek', 'Spyglass'],
            rows: [
              ['Price', '$7.99 once, Mac App Store', 'Free for 7 days, then $12 once; Drive plan $4/month'],
              ['Requires', 'macOS 10.15 or later', 'macOS 14 or later'],
              ['Latest version', '2.6.4, April 2, 2022', '2.1.0, November 8, 2026'],
              ['Markdown', 'GitHub-style, table of contents, MathJax, Mermaid, TextBundle', 'GitHub-style, alerts, math, Mermaid, images next to the file'],
              ['Code', '191 highlight.js or 273 Prism languages', 'About 190 languages, executable shebang scripts, Makefiles'],
              ['Search and jump to line in the preview', 'Yes', 'No'],
              ['Themes', 'Over 70, plus custom CSS', 'Light, dark or match system; code font size'],
              ['XML files', 'Listed as not supported', 'Highlighted; binary plists shown as XML'],
              ['Archives and packages', 'Not listed', 'zip, tar, gz, bz2, xz, ISO; .jar, .apk, .whl and more'],
              ['Notebooks, SQLite, folders', 'Not listed', 'Yes'],
              ['Apps and binaries', 'Not listed', 'Version, signature, entitlements, architectures'],
              ['Google Drive files', 'Not listed', 'Free card; rendered documents on the Drive plan'],
              ['Sharing', 'Family Sharing', 'One license covers all your Macs'],
            ],
            note: 'Checked December 1, 2026 on the <a href="https://apps.apple.com/us/app/peek-a-quick-look-extension/id1554235898">Peek App Store listing</a> and <a href="https://www.bigzlabs.com/peek.html">bigzlabs.com/peek</a>.',
          },
        },
        {
          h: 'Where Peek is the better pick',
          html: `<p>If you mostly read Markdown and source code in Quick Look, Peek has tools Spyglass doesn't. You can search inside a preview and jump to a line, and it remembers where you scrolled, so a long file opens where you left it. It has over 70 light and dark themes and accepts your own CSS. It also previews PostScript and TextBundle, can make PDFs searchable through its .ePDF trick, and supports force-click Look Up.</p>
<p>It costs about $4 less, comes from the App Store (so it installs and updates there and works with Family Sharing), and runs on macOS versions back to 10.15 Catalina. If you're on an older Mac, Spyglass isn't an option: it needs macOS 14.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is for the files that aren't text. Press Space on a zip and you get its file tree; on a <code>.whl</code> or <code>.jar</code>, the package name and version; on a SQLite database, its tables and first 500 rows; on a notebook, the cells with their plots; on an app, its signature and entitlements; on a folder, a list with its total size. Peek's listing doesn't mention any of those.</p>
<p>It also handles Google Drive for desktop files, which Quick Look otherwise shows as JSON. And Peek's listing says it can't preview XML; Spyglass highlights XML and shows binary plists as XML.</p>
<p>Spyglass had a release in November 2026. Peek's listing shows no update since April 2022. That doesn't mean Peek is broken, but you're buying an app whose last listed release is four years old.</p>`,
        },
        {
          h: 'Running both',
          html: `<p>Both claim Markdown and many code types, and macOS uses one extension per file type. With both installed, one silently wins for those files. System Settings switches whole extensions, not single types, so you can't give Markdown to Peek and zips to Spyglass. Pick one, or turn the other off in System Settings, General, Login Items &amp; Extensions, Quick Look.</p>`,
        },
      ],
      faq: [
        ['Is Peek still updated?', '<p>Its App Store listing shows version 2.6.4 from April 2, 2022 as the latest release, as of December 1, 2026.</p>'],
        ['Can I try Spyglass before paying?', '<p>Yes. Every format is free for 7 days from the first launch, with no card or account.</p>'],
        ['Does Spyglass have a preview size limit like Peek?', '<p>Peek lets you set a limit between 5 KB and 1 MB. Spyglass has no such setting; it caps some formats instead, such as 500 rows per SQLite table and 10,000 rows for JSON Lines.</p>'],
      ],
      related: ['glance', 'qlmarkdown', 'best-quick-look-extensions-mac', 'quick-look-syntax-highlighting-mac'],
    },

    // 15
    {
      slug: 'glance',
      title: 'Glance Quick Look plugin vs Spyglass, compared',
      description: 'Glance is a free, open-source Quick Look app whose Homebrew cask was disabled in 2026 for failing Gatekeeper. How it compares with Spyglass and when to keep it.',
      h1: 'Spyglass vs Glance, the Quick Look plugin',
      crumb: 'Spyglass vs Glance',
      updated: UPDATED,
      answer: `<p>This compares chamburr's Glance, the free, MIT-licensed all-in-one Quick Look app on GitHub, not glance.md, which is a different Markdown app. Glance previews code, Markdown, zip, tar and 7z archives, notebooks and TSV files. It isn't notarized, and Homebrew disabled its official cask on September 1, 2026 because it fails the Gatekeeper check. Spyglass is notarized, covers all of those except 7z, loads local images in Markdown, and adds SQLite, apps, folders and Google Drive files for $12 once.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>Glance facts are from its GitHub README and Homebrew's cask data. Spyglass is version 2.1.0.</p>`,
          table: {
            head: ['', 'Glance (chamburr)', 'Spyglass'],
            rows: [
              ['Price', 'Free, MIT license', 'Free for 7 days, then $12 once'],
              ['Notarized by Apple', 'No; the README has you remove the quarantine flag', 'Yes, signed with a Developer ID'],
              ['Homebrew', 'Official cask disabled September 1, 2026; install from <code>chamburr/tap/glance</code>', '<code>brew install --cask magicelk235/magicelklabs/spyglass</code>'],
              ['Latest version', '1.5.4', '2.1.0, November 8, 2026'],
              ['Markdown', 'goldmark, including .Rmd and .qmd; local images not loaded', 'GitHub-style with alerts, math, Mermaid; images next to the file shown'],
              ['Code', 'Chroma highlighting', 'About 190 languages, executable shebang scripts, Makefiles'],
              ['Archives', '.7z, .tar, .tar.gz, .zip', '.zip, .tar, .gz, .bz2, .xz, .iso; no 7z'],
              ['Notebooks', 'Yes', 'Yes, with plots, LaTeX and colored tracebacks'],
              ['Tables', '.tsv, .tab', '.tsv, .jsonl, .ndjson, sortable, first 10,000 rows'],
              ['Plists and XML', 'README says macOS doesn\'t allow them', 'Yes; binary plists shown as XML'],
              ['SQLite, apps, binaries, folders, torrents, Google Drive', 'No', 'Yes'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://github.com/chamburr/glance">github.com/chamburr/glance</a> and <a href="https://formulae.brew.sh/api/cask/glance-chamburr.json">formulae.brew.sh</a>.',
          },
        },
        {
          h: 'Which Glance?',
          html: `<p>Two Mac apps share the name. This page is about the open-source Quick Look plugin, originally by Samuel Meuli and now maintained as a fork by chamburr, which previews many file types. glance.md is a separate Markdown app. If you installed Glance with Homebrew as <code>glance-chamburr</code>, it's the one compared here.</p>`,
        },
        {
          h: 'Where Glance is the better pick',
          html: `<p>Glance is free and its source is MIT-licensed, so you can read it, change it and add formats yourself; the README explains how to add a file type. It previews 7z archives, which Spyglass 2.1.0 doesn't, and it renders R Markdown and Quarto files. If you're comfortable removing the quarantine flag and it does what you need on your Mac, there's no reason to pay for a replacement.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is notarized, so it installs like any other downloaded app, and its Homebrew cask is live. Glance's README notes that Markdown images on your disk aren't loaded; Spyglass shows images that sit next to the file. Spyglass also covers file types outside Glance's list: SQLite databases, app bundles and installers, Mach-O binaries, folders, packages like <code>.whl</code> and <code>.jar</code>, JSON Lines, and Google Drive for desktop files. Its last release was November 2026.</p>
<p>Spyglass's source is public too, but under the PolyForm Shield license, which isn't an open-source license. If an OSI-approved license matters to you, Glance has it.</p>`,
        },
        {
          h: 'Installing Glance today',
          html: `<p>The README gives two routes: <code>brew install --cask chamburr/tap/glance</code> (uninstall <code>glance-chamburr</code> first if you had it), or download the DMG from GitHub and run:</p>
<pre><code>xattr -rd com.apple.quarantine /Applications/Glance.app</code></pre>
<p>That removes the quarantine flag, which means Gatekeeper won't check the app when it opens. Only do that for software whose source you trust.</p>`,
        },
        {
          h: 'Switching from Glance to Spyglass',
          html: `<p>Both claim Markdown, code, zips and notebooks, and macOS uses one extension per file type. Uninstall Glance or turn its extension off in System Settings, General, Login Items &amp; Extensions, Quick Look, then open Spyglass once. If you still need 7z previews, BetterZip's Quick Look extension handles 7z and RAR without a license. It also claims zip and tar, so for those two only one of the extensions will answer.</p>`,
        },
      ],
      faq: [
        ['Why did Homebrew disable glance-chamburr?', '<p>Homebrew lists the reason as "fails_gatekeeper_check": the app isn\'t notarized. The cask was disabled on September 1, 2026.</p>'],
        ['Is the Glance Quick Look plugin the same as glance.md?', '<p>No. They\'re different apps from different developers that happen to share a name.</p>'],
        ['Does Glance work on macOS Sequoia?', '<p>Glance is a modern Quick Look extension, not a .qlgenerator, so the Sequoia plugin change doesn\'t remove it. The install hurdles are about notarization.</p>'],
      ],
      related: ['peek', 'qlmarkdown', 'quick-look-plugins-not-working-sequoia', 'view-zip-contents-without-extracting-mac'],
    },

    // 16
    {
      slug: 'qlmarkdown',
      title: 'QLMarkdown alternative? When Spyglass makes sense',
      description: 'QLMarkdown is a free, notarized Markdown extension for Quick Look. When it is the right choice, and when Spyglass is worth $12 for code, JSON, zips and more.',
      h1: 'Spyglass vs QLMarkdown',
      crumb: 'Spyglass vs QLMarkdown',
      updated: UPDATED,
      answer: `<p>If Markdown is all you want in Quick Look, use QLMarkdown. It's free, notarized, actively maintained and more configurable than Spyglass for Markdown. Spyglass makes sense when you also want code, JSON, notebooks, archives, SQLite, apps and Google Drive files from one extension, for $12 once after a 7-day trial.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>QLMarkdown facts are from its GitHub README and Homebrew's cask data. Spyglass is version 2.1.0.</p>`,
          table: {
            head: ['', 'QLMarkdown', 'Spyglass'],
            rows: [
              ['Price', 'Free, GPL-3.0', 'Free for 7 days, then $12 once'],
              ['Requires', 'macOS 12 or later', 'macOS 14 or later'],
              ['Notarized', 'Yes', 'Yes'],
              ['Homebrew', '<code>brew install --cask qlmarkdown</code>, version 1.5.7', '<code>brew install --cask magicelk235/magicelklabs/spyglass</code>'],
              ['Markdown engine', 'cmark-gfm with extensions', 'markdown-it with GitHub-style plugins'],
              ['Tables, task lists, footnotes, alerts', 'Yes', 'Yes'],
              ['Math and Mermaid', 'Yes; libraries embedded or loaded from a CDN', 'Yes, offline'],
              ['Emoji shortcodes, wikilinks', 'Yes', 'No'],
              ['Local images', 'Embedded into the preview', 'Images next to the file shown'],
              ['Themes and custom CSS', 'Yes', 'No; light, dark or match system'],
              ['Command line tool', 'Yes', 'No'],
              ['Other Markdown-like files', '.rmd, .qmd, .mdx, .mdc, .apib, .mermaid, TextBundle', '.md, .markdown, .mdx'],
              ['Other formats', 'None', 'Code, JSON, plists, notebooks, diffs, archives, SQLite, apps, folders, Google Drive'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://github.com/sbarex/QLMarkdown">github.com/sbarex/QLMarkdown</a> and <a href="https://formulae.brew.sh/api/cask/qlmarkdown.json">formulae.brew.sh</a>.',
          },
        },
        {
          h: 'Where QLMarkdown is the better pick',
          html: `<p>For Markdown alone it does more, and it's free. You can pick a theme or write your own CSS, set the base font size, and turn individual extensions on and off. It renders emoji shortcodes, <code>[[wikilinks]]</code> and hashtags, which matters if your notes come from Obsidian or a similar app. It previews R Markdown, Quarto, API Blueprint and TextBundle files, and it has a command line tool that converts Markdown to HTML with the same settings.</p>
<p>It's also the safer bet on an older Mac: it runs on macOS 12, and Spyglass needs 14.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is worth it when Markdown is one of many file types you press Space on. The same install highlights source code in about 190 languages, formats minified JSON, shows binary plists as XML, renders notebooks with their plots, colors diffs with a tab per file, lists what's inside zips and packages, shows SQLite tables, app signatures and folder sizes, and turns Google Drive <code>.gdoc</code> files into readable cards.</p>
<p>For Markdown itself the two are close on GitHub-style features. Spyglass draws math and Mermaid without any network access, because its format previews never go online. QLMarkdown can do the same if you choose to embed those libraries rather than load them from a CDN.</p>`,
        },
        {
          h: 'Can you keep both?',
          html: `<p>Not for Markdown. Both extensions claim Markdown files, macOS uses one extension per file type, and System Settings switches whole extensions on or off. With both on, one of them wins for <code>.md</code> files and you can't choose which per type. If you want QLMarkdown's Markdown and Spyglass's everything else, you'd have to give up one or the other for Markdown.</p>`,
        },
        {
          h: 'Moving between them',
          html: `<p>To try Spyglass, open it once and turn off the QLMarkdown extension in System Settings, General, Login Items &amp; Extensions, Quick Look (macOS 14: Privacy &amp; Security, Extensions, Quick Look). To go back, reverse it. Nothing else changes, since neither app touches your files. The <a href="/spyglass/guides/quick-look-markdown-mac/">Markdown in Quick Look guide</a> shows what each one renders.</p>`,
        },
      ],
      faq: [
        ['Is QLMarkdown deprecated on Homebrew?', '<p>No. As of December 1, 2026 the <code>qlmarkdown</code> cask is live at version 1.5.7 and not marked deprecated.</p>'],
        ['Does Spyglass support wikilinks?', '<p>No. Spyglass 2.1.0 renders GitHub-style Markdown. QLMarkdown supports wikilinks.</p>'],
        ['Is QLMarkdown safe to install?', '<p>Its precompiled app is signed and notarized, according to its README, and the source is on GitHub under GPL-3.0.</p>'],
      ],
      related: ['quick-look-markdown-mac', 'peek', 'glance', 'best-quick-look-extensions-mac'],
    },
  ],
};
