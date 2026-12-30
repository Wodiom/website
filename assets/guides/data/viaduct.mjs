// Viaduct's video pages, rendered by assets/guides/build.mjs. Its guides come
// from viaduct/extensions/build.js instead, so this file has no guides.

const A = '/viaduct/assets/';

export default {
  dir: '/viaduct/',
  name: 'Viaduct',
  guidesHref: '/viaduct/extensions/',
  theme: { canvas: '#0B0F0E', surface: '#141A19', elevated: '#1C2423', card: '#232C2B', ink: '#F1F1EA', body: '#ABB7B4', mute: '#8C9996', accent: '#8DB5B1', onAccent: '#0A1A1E' },
  mark: { src: A + 'viaduct-appicon.png', w: 26, h: 26 },
  icon: A + 'viaduct-icon-dark.png',
  og: A + 'viaduct-og.jpg',
  ogAlt: 'A large jigsaw piece with the Viaduct icon set into its side, carrying the line: Chrome extensions now fit in Safari',
  primary: { label: 'Download', href: 'https://github.com/Wodiom/viaduct-app/releases/latest/download/Viaduct.dmg' },
  secondary: { label: 'Pricing', href: '/viaduct/#pricing' },
  footerLinks: [
    ['Extensions', '/viaduct/extensions/'],
    ['CLI', '/viaduct-cli/'],
    ['Privacy', '/viaduct/privacy.html'],
    ['Terms', '/viaduct/terms.html'],
    ['Security', '/viaduct/security.html'],
    ['License', '/viaduct/license.html'],
  ],

  videos: [
    {
      slug: 'install-chrome-extension-in-safari',
      title: 'Video: Install a Chrome Extension in Safari on Mac',
      h1: 'Installing a Chrome extension in Safari',
      description: 'Watch Dark Reader go from the Chrome Web Store into Safari on a Mac: click Add to Safari, let Viaduct convert and sign it, then open it from the toolbar.',
      html: `<p>Dark Reader's page in the Chrome Web Store is open in Safari, and with Viaduct on the Mac its button says Add to Safari. One click converts, signs and installs the extension. At the end, Dark Reader's popup opens from Safari's toolbar.</p>
<p>To do the same, follow <a href="/viaduct/extensions/chrome-extensions-in-safari/">the written guide</a>. If you have the extension as a file, <a href="/viaduct/videos/install-crx-in-safari/">watch a .crx being installed</a>.</p>`,
      file: A + 'viaduct-install.mp4', thumb: A + 'viaduct-install-thumb.jpg', w: 1440, h: 810, seconds: 28,
      uploaded: '2026-10-13T15:31:00+03:00',
    },
    {
      slug: 'install-crx-in-safari',
      title: 'Video: Install a .crx File in Safari on Mac',
      h1: 'Installing a .crx file in Safari',
      description: "Watch a .crx file become a Safari extension on a Mac: drop it on Viaduct's window, click Convert & Install, and it's installed in Safari.",
      html: `<p>Dark Reader's .crx file is dropped on Viaduct's window. Convert &amp; Install builds and signs it, and the window then reads Installed in Safari. The build usually takes a minute or two, so the video cuts it short.</p>
<p><a href="/viaduct/guides/install-crx-file-mac/">The written guide</a> covers .zip files and unpacked folders too. For an extension in the Chrome Web Store, <a href="/viaduct/videos/install-chrome-extension-in-safari/">watch it installed from its store page</a>.</p>`,
      file: A + 'viaduct-drop.mp4', thumb: A + 'viaduct-drop-thumb.jpg', w: 1260, h: 940, seconds: 16,
      uploaded: '2026-11-09T15:51:33+02:00',
    },
  ],
};
