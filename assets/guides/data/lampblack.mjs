// Lampblack guides and comparison pages. Facts checked December 1, 2026 against
// lampblack/README.md, lampblack/docs/design.md (verified facts 7 to 9),
// lampblack/website/BRIEF.md, /lampblack/index.html, Apple Support mchlp1225,
// Apple's HIG (App icons) and replacicon.app.

const P = '/lampblack/';
const G = `${P}guides/`;
const VS = `${P}vs/`;

// Per-app pages. Every app was checked on macOS 27.3 (26C5047e) on December 18, 2026 with
// lampblack-cli: `scan` for what macOS does with the icon, `layers` for the macOS Dark render
// and Lampblack's dark icon (lampblack/assets/apps/<slug>-{macos,lampblack}.webp). Only apps the
// scanner puts under "Needs a dark icon" and whose generated icon looks right get a page.
const CHECKED = '2026-12-18';
const OWN = 'Ships its own dark icon';
const MACOS = 'macOS makes a dark version';
const DARK_ALREADY = 'No dark icon, but its own icon is already dark';
const bright = (key) => `Stays bright (<a href="${G}${key}-dark-icon-mac/">see its page</a>)`;

const APPS = [
  {
    key: 'zoom', name: 'Zoom', version: '7.1.0', color: 'blue', source: 'an icon file with no dark set',
    light: 'white Zoom wordmark on a bright blue plate',
    dark: 'the wordmark, in Zoom blue, on the dark plate',
    extra: '<p>In your Applications folder the app is called <strong>zoom.us</strong>, so look for that name in Finder and in Lampblack\'s list.</p>',
    group: 'meeting and chat apps',
    others: [['Microsoft Teams', OWN], ['Discord', OWN], ['Slack', MACOS], ['Webex', DARK_ALREADY], ['Jitsi Meet', bright('jitsi-meet')]],
    dev: 'Zoom',
    related: ['superhuman', 'thunderbird'],
  },
  {
    key: 'canva', name: 'Canva', version: '1.130.0', color: 'bright', source: 'an icon file with no dark set',
    light: 'white Canva script on a teal-to-purple gradient',
    dark: 'the Canva script, in its teal-to-purple gradient, on the dark plate',
    group: 'design apps',
    others: [['Figma', OWN], ['GIMP', OWN], ['Aseprite', MACOS], ['Blockbench', bright('blockbench')]],
    dev: 'Canva',
    related: ['blockbench', 'google-drive'],
  },
  {
    key: 'google-drive', name: 'Google Drive', version: '129.0', color: 'white', source: 'an icon file with no dark set',
    light: 'three-colored triangle on a white plate',
    dark: 'the triangle, in its own green, blue and yellow, on the dark plate',
    extra: '<p>Drive for desktop also puts a Google Docs app in your Applications folder. macOS does make a dark version of that one, so Docs goes dark while Drive stays white beside it.</p>',
    group: 'cloud storage apps',
    others: [['Google Docs (installed with Drive)', MACOS], ['Dropbox', MACOS], ['OneDrive', OWN]],
    dev: 'Google',
    related: ['canva', 'zoom'],
  },
  {
    key: 'proton-vpn', name: 'Proton VPN', version: '6.5.2', color: 'white', source: 'an asset catalog with no dark appearance',
    light: 'purple-to-teal triangle on a white plate',
    dark: 'the triangle, in its purple-to-teal gradient, on the dark plate',
    group: 'VPN apps',
    others: [['Proton Mail (same company)', OWN], ['Surfshark', OWN], ['NordVPN', MACOS], ['Mullvad VPN', DARK_ALREADY]],
    dev: 'Proton',
    related: ['thunderbird', 'superhuman'],
  },
  {
    key: 'postman', name: 'Postman', version: '12.41.3', color: 'orange', source: 'an icon file with no dark set',
    light: 'white figure on an orange plate',
    dark: 'the figure, drawn in Postman orange, on the dark plate',
    group: 'developer tools',
    others: [['Visual Studio Code', MACOS], ['Docker Desktop', MACOS], ['GitHub Desktop', OWN], ['Warp', OWN], ['Sublime Text', bright('sublime-text')], ['Bruno', bright('bruno')]],
    dev: 'Postman',
    related: ['sublime-text', 'blockbench'],
  },
  {
    key: 'sublime-text', name: 'Sublime Text', version: 'Build 4215', color: 'grey', source: 'an icon file with no dark set',
    light: 'orange S on a mid-grey plate',
    dark: 'the orange S on the dark plate',
    extra: '<p>The grey plate makes it look less out of place than a white icon, but it\'s still clearly lighter than the plate macOS draws behind the dark icons around it.</p>',
    group: 'code editors',
    others: [['Visual Studio Code', MACOS], ['iTerm2', OWN], ['Warp', OWN], ['Zed', DARK_ALREADY], ['Postman', bright('postman')]],
    dev: 'Sublime HQ',
    related: ['postman', 'sublime-merge'],
  },
  {
    key: 'blockbench', name: 'Blockbench', version: '5.2.4', color: 'blue', source: 'an icon file with no dark set',
    light: 'white bench on a blue plate',
    dark: 'the bench, in blue, on the dark plate',
    extra: '<p>Lampblack\'s version draws the bench in blue rather than white. If you\'d rather have a white bench, pick a dark image of your own with Use Your Own Icon.</p>',
    group: '3D and pixel art apps',
    others: [['Blender', OWN], ['GIMP', OWN], ['Aseprite', MACOS], ['Canva', bright('canva')]],
    dev: 'the Blockbench project',
    related: ['canva', 'postman'],
  },
  {
    key: 'superhuman', name: 'Superhuman', version: '1045.0.13', color: 'purple', source: 'an icon file with no dark set',
    light: 'white envelope on a purple plate',
    dark: 'the envelope, in purple, on the dark plate',
    group: 'mail apps',
    others: [['Microsoft Outlook', OWN], ['Mimestream', OWN], ['Proton Mail', OWN], ['Thunderbird', bright('thunderbird')]],
    dev: 'Superhuman',
    related: ['thunderbird', 'zoom'],
  },
  {
    key: 'thunderbird', name: 'Thunderbird', version: '162.0', color: 'white', source: 'an icon file with no dark set',
    light: 'blue bird wrapped around a white envelope, on a white plate',
    dark: 'the blue bird on the dark plate',
    extra: '<p>The envelope is white like the plate, so Lampblack treats it as plate: in the dark icon it takes on the plate\'s dark color and keeps a light outline.</p>',
    group: 'mail apps',
    others: [['Microsoft Outlook', OWN], ['Mimestream', OWN], ['Proton Mail', OWN], ['Superhuman', bright('superhuman')]],
    dev: 'the Thunderbird team',
    related: ['superhuman', 'proton-vpn'],
  },
  // Added December 18, 2026. Each app was downloaded from its developer's own release (the URLs
  // in its Homebrew cask) and checked the same way: version from Info.plist, icon source from the
  // bundle (an .icns with no dark set, or an Assets.car whose AppIcon has no dark appearance),
  // developer from the Developer ID signature. Comparison rows are `lampblack-cli scan` results
  // for the same day; 'Stays bright' marks apps the scanner puts under "Needs a dark icon" that
  // have no page here.
  {
    key: 'arduino-ide', name: 'Arduino IDE', version: '2.3.11', color: 'teal', source: 'an icon file with no dark set',
    light: 'white infinity sign with a minus and a plus on a teal plate',
    dark: 'the infinity sign, in teal, on the dark plate',
    group: 'maker apps',
    others: [['Raspberry Pi Imager', OWN], ['Bambu Studio', MACOS], ['PrusaSlicer', MACOS], ['OrcaSlicer', 'Stays bright']],
    dev: 'Arduino',
    related: ['macvim', 'sublime-text'],
  },
  {
    key: 'bruno', name: 'Bruno', version: '4.4.0', color: 'white', source: 'an icon file with no dark set',
    light: 'orange dog face on a white plate',
    dark: 'the dog face on the dark plate',
    group: 'developer tools',
    others: [['Proxyman', OWN], ['TablePlus', OWN], ['MongoDB Compass', MACOS], ['Insomnia', 'Stays bright'], ['Postman', bright('postman')]],
    dev: 'the Bruno team',
    related: ['postman', 'charles'],
  },
  {
    key: 'charles', name: 'Charles', version: '5.2.3', color: 'teal', source: 'an icon file with no dark set',
    light: 'white jug painted with flowers on a teal plate',
    dark: 'the white jug on the dark plate',
    group: 'network tools',
    others: [['Proxyman', OWN], ['Wireshark', OWN], ['Cloudflare WARP', OWN], ['Cyberduck', MACOS], ['Bruno', bright('bruno')]],
    dev: 'XK72',
    related: ['bruno', 'postman'],
  },
  {
    key: 'macvim', name: 'MacVim', version: 'r184', color: 'green', source: 'an icon file with no dark set',
    light: 'white V on a green plate',
    dark: 'the V, in green, on the dark plate',
    group: 'code editors',
    others: [['Visual Studio Code', MACOS], ['BBEdit', OWN], ['CotEditor', OWN], ['Zed', DARK_ALREADY], ['Sublime Text', bright('sublime-text')]],
    dev: 'the MacVim project',
    related: ['sublime-text', 'sublime-merge'],
  },
  {
    key: 'sublime-merge', name: 'Sublime Merge', version: 'Build 2136', color: 'grey', source: 'an icon file with no dark set',
    light: 'teal merge arrow on a mid-grey plate',
    dark: 'the teal arrow on the dark plate',
    group: 'Git and diff apps',
    others: [['GitHub Desktop', OWN], ['Fork', OWN], ['Kaleidoscope', OWN], ['GitKraken', DARK_ALREADY], ['Sublime Text (same developer)', bright('sublime-text')]],
    dev: 'Sublime HQ',
    related: ['sublime-text', 'macvim'],
  },
  {
    key: 'lm-studio', name: 'LM Studio', version: '0.4.31', color: 'purple', source: 'an icon file with no dark set',
    light: 'white bars on a purple plate',
    dark: 'the bars, in purple, on the dark plate',
    group: 'AI apps',
    others: [['ChatGPT', OWN], ['Claude', OWN], ['Perplexity', OWN], ['Jan', MACOS]],
    dev: 'Element Labs',
    related: ['bruno', 'macvim'],
  },
  {
    key: 'joplin', name: 'Joplin', version: '3.7.24', color: 'blue', source: 'an icon file with no dark set',
    light: 'white J on a blue plate',
    dark: 'the J, in blue, on the dark plate',
    group: 'note-taking apps',
    others: [['Notion', OWN], ['Typora', OWN], ['Logseq', MACOS], ['Anytype', DARK_ALREADY], ['AppFlowy', bright('appflowy')]],
    dev: 'the Joplin team',
    related: ['appflowy', 'ente-auth'],
  },
  {
    key: 'appflowy', name: 'AppFlowy', version: '0.15.3', color: 'white', source: 'an asset catalog with no dark appearance',
    light: 'four colored shapes (purple, blue, pink and yellow) on a white plate',
    dark: 'the four shapes, in their own colors, on the dark plate',
    group: 'note-taking apps',
    others: [['Notion', OWN], ['Typora', OWN], ['Logseq', MACOS], ['Anytype', DARK_ALREADY], ['Joplin', bright('joplin')]],
    dev: 'AppFlowy',
    related: ['joplin', 'canva'],
  },
  {
    key: 'ente-auth', name: 'Ente Auth', version: '4.4.27', color: 'purple', source: 'an asset catalog with no dark appearance',
    light: 'white e with a purple shield on a purple plate',
    dark: 'the white e and its purple shield on the dark plate',
    group: 'password and two-factor apps',
    others: [['1Password', OWN], ['KeePassXC', OWN], ['Bitwarden', MACOS], ['Proton Pass', 'Stays bright'], ['Enpass', 'Stays bright']],
    dev: 'Ente',
    related: ['proton-vpn', 'joplin'],
  },
  {
    key: 'shottr', name: 'Shottr', version: '1.10.0', color: 'orange', source: 'an asset catalog with no dark appearance',
    light: 'white S on an orange plate',
    dark: 'the white S on the dark plate',
    group: 'screen capture apps',
    others: [['Xnapper', MACOS], ['Flameshot', MACOS], ['Loom', OWN], ['CleanShot X', 'Stays bright'], ['Snagit', bright('snagit')]],
    dev: 'Shottr\'s developer',
    related: ['snagit', 'camtasia'],
  },
  {
    key: 'snagit', name: 'Snagit', version: '2027.0.1', color: 'blue', source: 'an icon file with no dark set',
    light: 'white S on a blue plate',
    dark: 'the S, in blue, on the dark plate',
    group: 'screen capture apps',
    others: [['Loom', OWN], ['Kap', MACOS], ['Xnapper', MACOS], ['Shottr', bright('shottr')], ['Camtasia (same developer)', bright('camtasia')]],
    dev: 'TechSmith',
    related: ['shottr', 'camtasia'],
  },
  {
    key: 'camtasia', name: 'Camtasia', version: '2027.0.3', color: 'green', source: 'an icon file with no dark set',
    light: 'white C on a green plate',
    dark: 'the C, in green, on the dark plate',
    group: 'video apps',
    others: [['Descript', MACOS], ['Kdenlive', MACOS], ['LosslessCut', MACOS], ['HandBrake', OWN], ['Snagit (same developer)', bright('snagit')]],
    dev: 'TechSmith',
    related: ['snagit', 'fl-studio'],
  },
  {
    key: 'fl-studio', name: 'FL Studio', version: '26.2.2', color: 'grey', source: 'an icon file with no dark set',
    light: 'orange fruit with green leaves on a slate-grey plate',
    dark: 'the fruit on the dark plate',
    extra: '<p>In your Applications folder and in Lampblack\'s list the app is called <strong>FL Studio 2026</strong>.</p>',
    group: 'music apps',
    others: [['Audacity', OWN], ['MuseScore 4', OWN], ['REAPER', MACOS], ['Native Access', MACOS]],
    dev: 'Image-Line',
    related: ['camtasia', 'canva'],
  },
  {
    key: 'dolphin', name: 'Dolphin', version: '2609b', color: 'blue', source: 'an icon file with no dark set',
    light: 'white dolphin on a light blue plate',
    dark: 'the dolphin, in blue, on the dark plate',
    extra: '<p>This is Dolphin, the GameCube and Wii emulator from dolphin-emu.org.</p>',
    group: 'game apps',
    others: [['Steam', OWN], ['PPSSPP', OWN], ['OpenEmu', MACOS], ['RetroArch', DARK_ALREADY], ['GeForce NOW', bright('geforce-now')]],
    dev: 'the Dolphin team',
    related: ['geforce-now', 'blockbench'],
  },
  {
    key: 'geforce-now', name: 'GeForce NOW', version: '2.0.91', color: 'green', source: 'an icon file with no dark set',
    light: 'white NVIDIA eye on a green plate',
    dark: 'the eye, in NVIDIA green, on the dark plate',
    extra: '<p>Lampblack lists the app as <strong>NVIDIA GeForce NOW</strong>, the name it gives itself.</p>',
    group: 'game apps',
    others: [['Steam', OWN], ['Moonlight', MACOS], ['Parsec', MACOS], ['Heroic Games Launcher', DARK_ALREADY], ['Dolphin', bright('dolphin')]],
    dev: 'NVIDIA',
    related: ['dolphin', 'jump-desktop'],
  },
  {
    key: 'jump-desktop', name: 'Jump Desktop', version: '10.15.46', color: 'blue', source: 'an asset catalog with no dark appearance',
    light: 'white cloud with a red jumping figure on a blue plate',
    dark: 'the cloud and the red figure on the dark plate',
    extra: '<p>We checked the download from Jump Desktop\'s website. The Mac App Store version is a separate build that we didn\'t check.</p>',
    group: 'remote desktop apps',
    others: [['Windows App', OWN], ['AnyDesk', MACOS], ['TeamViewer', MACOS], ['RealVNC Viewer', MACOS], ['Parsec', MACOS]],
    dev: 'Phase Five Systems',
    related: ['jitsi-meet', 'geforce-now'],
  },
  {
    key: 'jitsi-meet', name: 'Jitsi Meet', version: '2026.12.1', color: 'blue', source: 'an icon file with no dark set',
    light: 'white Jitsi figure on a light blue plate',
    dark: 'the figure, outlined in blue, on the dark plate',
    group: 'meeting and chat apps',
    others: [['Microsoft Teams', OWN], ['Discord', OWN], ['Slack', MACOS], ['Webex', DARK_ALREADY], ['Zoom', bright('zoom')]],
    dev: 'the Jitsi team',
    related: ['zoom', 'jump-desktop'],
  },
];

function appPage(a) {
  const n = a.name;
  return {
    slug: `${a.key}-dark-icon-mac`,
    title: `How to get a dark ${n} icon on macOS Tahoe`,
    description: `${n} keeps its ${a.color} icon in the Dark icon style on macOS Tahoe. Why it doesn't go dark, your options, and Lampblack's dark ${n} icon.`,
    h1: `A dark ${n} icon for your Mac`,
    crumb: `Dark ${n} icon`,
    blurb: `Stays ${a.color} in the Dark style. Checked with ${n} ${a.version}.`,
    updated: CHECKED,
    answer: `<p>${n} ships no dark icon, and macOS doesn't make one for it, so in the Dark icon style it keeps its ${a.light} while the Dock around it goes dark. macOS has no setting to change one app's icon. You can paste a dark icon in Finder yourself, or let <a href="${P}">Lampblack</a> make one from ${n}'s own logo.</p>`,
    sections: [
      {
        h: `What macOS does with the ${n} icon`,
        html: `<p>We checked ${n} ${a.version} on macOS 27.3 in December 2026. Its icon is ${a.source}, so there's no dark version for macOS to switch to. For many icons like that, macOS makes its own dark version by setting the logo on a dark plate. It leaves ${n}'s icon exactly as it is.</p>${a.extra || ''}
<div class="pair">
<figure><img src="${P}assets/apps/${a.key}-macos.webp" width="400" height="400" alt="${n}'s icon as macOS shows it in the Dark icon style: the ${a.light}, unchanged." loading="lazy" decoding="async"><figcaption>macOS, Dark style</figcaption></figure>
<figure><img src="${P}assets/apps/${a.key}-lampblack.webp" width="400" height="400" alt="Lampblack's dark icon for ${n}: ${a.dark}." loading="lazy" decoding="async"><figcaption>With Lampblack</figcaption></figure>
</div>`,
      },
      {
        h: `Other ${a.group} in the Dark style`,
        html: `<p>Checked the same day, most of them do go dark:</p>`,
        table: {
          head: ['App', 'In the Dark icon style'],
          rows: [[n, 'Stays bright'], ...a.others],
          note: 'Checked by Wodiom on macOS 27.3 on December 18, 2026. Developers change icons in updates, so an app can move from one row to another.',
        },
      },
      {
        h: `Ways to make the ${n} icon dark`,
        html: `<h3>Ask ${a.dev}</h3><p>The real fix is a dark icon inside the app. A short request to ${a.dev}, with a screenshot of your Dock, can get it on their list.</p><h3>Paste a dark icon in Finder</h3><p>Select ${n} in Applications, press <kbd>⌘</kbd><kbd>I</kbd>, click the small icon at the top of the Get Info window and paste a dark image. It stays dark in every icon style, and the next ${n} update that replaces the app removes it. <a href="${G}custom-app-icon-light-dark-mac/">Custom icons in light and dark</a> has the details.</p><h3>Use Lampblack</h3><p><a href="${P}">Lampblack</a> lists ${n} with the other apps macOS leaves bright and makes ${a.dark}. That icon shows only while the Dark style is on. In the other styles ${n} shows its own icon again, and after an update Lampblack sets the dark one back. It's $9 once, for macOS 26 or later.</p>`,
      },
    ],
    faq: [
      [`Does ${n} have a dark mode icon?`, `<p>Not in version ${a.version}. The app ships only its light icon, and macOS 27.3 doesn't make a dark one for it.</p>`],
      [`Does a custom icon change ${n} itself?`, `<p>No. Finder keeps the image in a hidden file inside the app's folder. ${n}'s own files and its code signature stay as they were.</p>`],
      ['Why do most of my other icons go dark?', `<p>Those apps ship a dark icon, or macOS makes one for them. <a href="${G}mac-app-icons-not-dark/">Why some app icons don't turn dark</a> explains the difference.</p>`],
    ],
    related: [...a.related.map((k) => `${k}-dark-icon-mac`), 'mac-app-icons-not-dark', 'custom-app-icon-light-dark-mac'],
  };
}

export default {
  dir: P,
  name: 'Lampblack',
  cli: false,
  theme: { canvas: '#0B0A08', surface: '#131110', elevated: '#1B1816', card: '#231F1C', ink: '#EDE6D8', body: '#B4AA9B', mute: '#8F8678', accent: '#EDE6D8', onAccent: '#14110D' },
  mark: { src: '/lampblack/assets/lampblack-mark.png', w: 28, h: 28 },
  icon: '/lampblack/assets/lampblack-appicon-dark-320.png',
  og: '/lampblack/assets/lampblack-og.jpg',
  ogAlt: 'Lampblack for Mac: Your whole Dock, dark. Dark icons for the apps that don’t ship one. Below, a magnified Dock of dark icons with Lampblack’s lamp in the middle.',
  primary: { label: 'Download', href: 'https://github.com/Wodiom/Lampblack/releases/latest/download/Lampblack.dmg' },
  secondary: { label: 'Pricing', href: '/lampblack/#pricing' },
  pitch: 'Lampblack finds the apps macOS leaves bright in the Dark icon style and gives each one a dark icon made from its own logo. $9 once, for macOS 26 or later.',
  footerLinks: [
    ['Guides', '/lampblack/guides/'],
    ['Privacy', '/lampblack/privacy.html'],
    ['Terms', '/lampblack/terms.html'],
    ['Security', '/lampblack/security.html'],
    ['License', '/lampblack/license.html'],
    ['Contact', 'mailto:support@wodiom.com'],
    ['Source', 'https://github.com/Wodiom/Lampblack'],
  ],
  hub: {
    title: 'Dark app icons on the Mac: Lampblack guides',
    description: 'How the Dark icon style in macOS Tahoe works, why some app icons stay bright, dark icons for Zoom, Canva, Google Drive and other apps, and Lampblack vs Replacicon.',
    h1: 'Guides to dark app icons on the Mac',
    appsHeading: 'Dark icons by app',
    intro: 'Short, practical answers about the Dark icon style that arrived in macOS 26 Tahoe: how to turn it on, why a few apps ignore it, and what you can do about the ones that stay bright.',
  },

  guides: [
    // G1
    {
      slug: 'mac-app-icons-not-dark',
      title: 'Why some Mac app icons stay bright in the Dark style',
      description: 'You turned on dark icons in macOS Tahoe and a few apps still glow white. Here is how macOS decides which icons go dark, and what fixes the ones that stay light.',
      h1: 'Why some app icons don\'t turn dark on your Mac',
      crumb: 'Icons that stay bright',
      updated: '2026-12-01',
      answer: `<p>In the Dark icon style, an app's icon goes dark in one of two ways: the developer shipped a dark version, or macOS makes one. For some icons macOS makes nothing, so they keep their light look in an otherwise dark Dock. On macOS 27.3, Proton VPN, Canva, Google Drive, Zoom and Blockbench are among them.</p><p>If almost every icon is still light, the cause is simpler: Dark mode is on but the icon style isn't. Those are two separate settings.</p>`,
      media: {
        src: '/lampblack/assets/dock-holdouts.webp', w: 1200, h: 630,
        alt: 'A Mac Dock in the Dark icon style. Proton VPN keeps its white icon and Canva its bright gradient while the icons around them are dark.',
        caption: 'Proton VPN and Canva keep their light icons in the Dark style. Most of the Dock goes dark around them.',
      },
      sections: [
        {
          h: 'First, rule out the wrong setting',
          html: `<p>The Appearance setting (Light, Dark, Auto) darkens windows, menus and buttons. It doesn't touch app icons. Icons follow a different control further down the same pane: <strong>Icon &amp; widget style</strong>. Apple describes both on its <a href="https://support.apple.com/guide/mac-help/change-appearance-settings-mchlp1225/mac">Appearance settings page</a>.</p><p>So if you switched to Dark mode and the Dock still looks white, nothing is broken. Set Icon &amp; widget style to Dark and most icons will follow. The steps, and the difference between Auto and Always, are in <a href="${G}make-app-icons-dark-mac/">how to make app icons dark on a Mac</a>.</p><p>If you already use the Dark style and only a handful of apps ignore it, the rest of this page is about you.</p>`,
        },
        {
          h: 'Three things can happen to an icon',
          html: `<p>When you pick the Dark style, macOS looks at what each app ships and ends up in one of three places.</p>`,
          table: {
            head: ['What the app ships', 'What the Dock shows in the Dark style', 'Examples'],
            rows: [
              ['A dark icon of its own', 'The developer\'s dark design', 'Finder, Chrome, Notes, Music'],
              ['No dark icon, and macOS darkens it', 'A dark version macOS makes, usually the logo on a dark plate', 'Slack, Asana, Google Docs, Visual Studio Code'],
              ['No dark icon, and macOS leaves it', 'The light icon, unchanged', `<a href="${G}proton-vpn-dark-icon-mac/">Proton VPN</a>, <a href="${G}canva-dark-icon-mac/">Canva</a>, <a href="${G}google-drive-dark-icon-mac/">Google Drive</a>, <a href="${G}zoom-dark-icon-mac/">Zoom</a>, <a href="${G}blockbench-dark-icon-mac/">Blockbench</a>`],
            ],
            note: 'Checked by Wodiom on macOS 27.3 at 256 px, the size the Dock asks for. Developers change icons in updates, so an app can move between rows.',
          },
        },
        {
          h: 'Why macOS skips some icons',
          html: `<p>Apple's <a href="https://developer.apple.com/design/human-interface-guidelines/app-icons">Human Interface Guidelines for app icons</a> tell developers they can design a variant for each appearance, and that "the system automatically generates variants you don't provide." That automatic step is selective. It handles many icons well and leaves others exactly as they were, and Apple doesn't publish the rules it uses.</p><p>The result also depends on size. macOS makes its dark versions per size, and they don't always agree. Visual Studio Code is a good example: at 1024 px it stays light, yet at every size the Dock uses it comes out dark. A large preview of an icon can therefore look different from the same icon in your Dock.</p><p>None of this is something you can change in System Settings. There is no per-app switch and no option to make macOS darken more aggressively.</p>`,
        },
        {
          h: 'What you can do about the bright ones',
          html: `<h3>Ask the developer</h3><p>The proper fix is a dark icon inside the app. Developers who build their icon in Apple's Icon Composer can add the dark variant there. A short request on the app's support page or issue tracker, with a screenshot of your Dock, is often enough to get it on the list.</p><h3>Paste a dark icon yourself</h3><p>Finder can give any app a custom icon: select the app, press <kbd>⌘</kbd><kbd>I</kbd>, click the small icon at the top of the Get Info window and paste an image. Two limits matter here. The custom icon is one image, so a dark one stays dark when you go back to the Default style. And an app update that replaces the app removes it. <a href="${G}custom-app-icon-light-dark-mac/">Custom icons in light and dark</a> covers this in detail.</p><h3>Use Lampblack</h3><p><a href="${P}">Lampblack</a> lists the apps macOS leaves bright and makes each one a dark icon from its own logo, set on the same dark plate macOS uses. You pick which apps get one. It shows those icons only while the Dark style is on, swaps them when you change style, and puts them back after app updates. It costs $9 once and needs macOS 26 or later.</p><p>If you would rather give apps a different design than a dark version of their own, an icon swapper such as Replacicon is the better tool. See <a href="${VS}replacicon/">Lampblack vs Replacicon</a>.</p>`,
        },
      ],
      faq: [
        ['Is this a bug in macOS Tahoe?', '<p>Not exactly. The app has no dark icon, and macOS\'s automatic darkening doesn\'t cover every icon. Apple hasn\'t said which icons it leaves alone or why.</p>'],
        ['Will restarting the Dock make the icon dark?', '<p>No. Running <code>killall Dock</code> reloads the icons the Dock shows, but it can\'t produce a dark version that neither the app nor macOS provides.</p>'],
        ['Do the Clear and Tinted styles leave icons bright too?', '<p>No. In Clear and Tinted, macOS restyles every app\'s own icon, older ones included. Only the Dark style leaves some icons light. Custom icons are the exception: macOS draws those exactly as they are in every style.</p>'],
        ['Why does an icon look dark in the Dock but light in a large preview?', '<p>macOS makes dark versions separately for each size, and some icons get one at small sizes only. Visual Studio Code is dark in the Dock and light at 1024 px.</p>'],
      ],
      related: ['make-app-icons-dark-mac', 'custom-app-icon-light-dark-mac', 'replacicon'],
    },

    // G2
    {
      slug: 'make-app-icons-dark-mac',
      title: 'How to turn on dark app icons in macOS Tahoe',
      description: 'Dark mode alone won\'t darken your Mac\'s app icons. The switch is Icon & widget style in Appearance settings. Steps, Auto vs Always, and what to expect after.',
      h1: 'How to make app icons dark on a Mac',
      crumb: 'Turn on dark icons',
      updated: '2026-12-01',
      answer: `<p>Open System Settings, click Appearance, and set <strong>Icon &amp; widget style</strong> to Dark. Then choose Always to keep icons dark all the time, or Auto to have them follow Light and Dark mode. It's free and built into macOS 26 Tahoe and later.</p>`,
      sections: [
        {
          h: 'Steps',
          html: `<ol><li>Choose Apple menu › System Settings.</li><li>Click <strong>Appearance</strong> in the sidebar. You may need to scroll down to find it.</li><li>Find <strong>Icon &amp; widget style</strong> and click <strong>Dark</strong>.</li><li>Pick <strong>Always</strong> or <strong>Auto</strong> under it.</li></ol><p>Apps that ship a dark icon switch to it, and macOS makes dark versions for many apps that don't. Widgets on the desktop change with them, since it's one setting for both.</p><p>The setting first appeared in macOS 26 Tahoe. Older versions of macOS don't have it, and there the only way to get dark icons is to replace them one by one.</p>`,
        },
        {
          h: 'Dark mode and dark icons are separate',
          html: `<p>This trips up a lot of people. The <strong>Appearance</strong> row at the top of the pane (Light, Dark, Auto) controls windows, menus and buttons. Icon &amp; widget style controls icons. You can mix them freely:</p>`,
          table: {
            head: ['Appearance', 'Icon &amp; widget style', 'What you get'],
            rows: [
              ['Dark', 'Default', 'Dark windows, light icons. The usual cause of "my icons won\'t go dark".'],
              ['Light', 'Dark, Always', 'Light windows, dark icons.'],
              ['Dark', 'Dark, Auto', 'Both dark. Switch Appearance to Light and the icons go light too.'],
              ['Auto', 'Dark, Auto', 'Everything changes together on the schedule macOS uses for Auto.'],
            ],
          },
        },
        {
          h: 'Auto or Always',
          html: `<p><strong>Always</strong> keeps icons dark whatever the rest of the system is doing. Pick it if you like dark icons on a light desktop, or if you want the Dock to look the same all day.</p><p><strong>Auto</strong> ties the icons to the Appearance setting. On its own that only matters when you change Appearance by hand. Combined with Appearance set to Auto, which Apple says follows your Night Shift schedule or sunrise and sunset, your icons flip from light to dark in the evening along with your windows.</p>`,
        },
        {
          h: 'Checking the setting from Terminal',
          html: `<p>If you script your setup, the icon style is stored as a global default called <code>AppleIconAppearanceTheme</code>. Read it with:</p><pre><code>defaults read -g AppleIconAppearanceTheme</code></pre><ul><li>No value (the command reports it doesn't exist): Default, light icons.</li><li><code>RegularDark</code>: Dark, Always.</li><li><code>RegularAutomatic</code>: Dark, Auto.</li><li><code>ClearDark</code> or <code>TintedDark</code>: Clear or Tinted, set to Always.</li></ul><p>Use it to check which style a Mac is on. To change the style, use System Settings.</p>`,
        },
        {
          h: 'What Clear and Tinted do instead',
          html: `<p>The same row has two more choices. <strong>Clear</strong> makes icons transparent, with its own Light, Dark and Auto options. <strong>Tinted</strong> draws icons opaque on a dark background in the color you choose. In both, macOS restyles every app's own icon, so no app is left out the way some are in the Dark style. A custom icon you set yourself is drawn exactly as it is, with no glass or tint. More on that in <a href="${G}custom-app-icon-light-dark-mac/">custom icons in light and dark</a>.</p>`,
        },
        {
          h: 'Some icons stayed light',
          html: `<p>That's normal. macOS can only darken an icon when the app ships a dark version or when its own automatic darkening handles it, and it skips some icons. <a href="${G}mac-app-icons-not-dark/">Why some app icons don't turn dark</a> explains which ones and why.</p><p>For those leftovers, <a href="${P}">Lampblack</a> makes a dark icon from each app's own logo and shows it only in the Dark style. In Default, Clear and Tinted each app shows its own icon, unless you gave it a light icon of your own.</p>`,
        },
      ],
      faq: [
        ['Why are my icons still light with Dark mode on?', '<p>Dark mode doesn\'t change icons. Set Icon &amp; widget style to Dark in System Settings › Appearance.</p>'],
        ['Can I make only some app icons dark?', '<p>Not with the built-in setting. Icon &amp; widget style applies to every app at once, and macOS has no per-app option. Lampblack lets you pick which apps get a dark icon, but it shows them only while the whole style is Dark.</p>'],
        ['Can I change folder colors too?', '<p>Yes. The same pane has a Folder color option for Finder\'s folder icons. It shows when Default, Dark or Clear is selected. With Tinted, one color setting covers icons, widgets and folders.</p>'],
      ],
      related: ['mac-app-icons-not-dark', 'custom-app-icon-light-dark-mac', 'replacicon'],
    },

    // G3
    {
      slug: 'custom-app-icon-light-dark-mac',
      title: 'Custom Mac app icons for light and dark: what works',
      description: 'A Finder custom icon holds one image, so it can\'t follow the Dark icon style by itself. What happens when you try, a manual workaround, and what Lampblack does.',
      h1: 'Can a custom app icon switch between light and dark on a Mac?',
      crumb: 'Custom icons in light and dark',
      updated: '2026-12-01',
      answer: `<p>Not on its own. A custom icon set in Finder's Get Info window holds one image, and the Dock shows that image in every icon style. macOS has no place for a second, dark custom icon. You can swap the icon by hand when you change styles, or let an app do the swap for you.</p>`,
      sections: [
        {
          h: 'How a Mac custom icon works',
          html: `<p>Select an app in Finder, press <kbd>⌘</kbd><kbd>I</kbd>, click the small icon at the top left of the Get Info window and press <kbd>⌘</kbd><kbd>V</kbd> to paste an image you copied. To undo it, click the same icon and press <kbd>Delete</kbd>.</p><p>Finder stores the image in a hidden file inside the app's folder and sets a flag that says "use this instead". The app's own files and its code signature stay as they were. The Dock picks up the new icon after it restarts, which you can force with <code>killall Dock</code> in Terminal.</p><p>From then on, that one image is the icon everywhere: in the Default style, the Dark style, Clear and Tinted. macOS doesn't add glass or a tint to it.</p>`,
        },
        {
          h: 'An icon file with a dark version doesn\'t help',
          html: `<p>The Mac's <code>.icns</code> format can carry a dark set alongside the light one. Apple's own icon files do this, and apps that ship such a file switch with the icon style.</p><p>As a custom icon, it only half works. Finder shows the right version for each style, but the Dock ignores the dark half and keeps showing the light one. Wodiom tested this on macOS 27.3 in November 2026, including clearing the Dock's icon cache and restarting it. The same file inside an app's bundle switched correctly. It's only as a custom icon that the Dock drops the dark set.</p><p>So the trick people try first, building one icon file with both looks, gets you a dark Finder and a light Dock.</p>`,
        },
        {
          h: 'The manual workaround',
          html: `<p>If you only care about two or three apps, you can do it by hand:</p><ol><li>Keep a light and a dark image for each app in a folder. <a href="https://macosicons.com/">macOSicons</a> is a free community library with dark designs for many popular apps.</li><li>When you switch the icon style, open Get Info for each app and paste the matching image.</li><li>Restart the Dock so it shows the change:</li></ol><pre><code>killall Dock</code></pre><p>This gets tedious with Auto, because the style changes with your Appearance every evening and morning. It also breaks quietly: an update that replaces an app removes its custom icon, and you'll need to paste it again.</p>`,
        },
        {
          h: 'What Lampblack does with your custom icons',
          html: `<p><a href="${P}">Lampblack</a> leaves apps with your own custom icon alone at first and lists them under <strong>Custom Icons</strong>. Click <strong>Include</strong> on one and Lampblack makes a dark icon from your custom icon: it lifts the logo off your image and sets it on macOS's dark plate.</p><p>That dark icon is shown only while the Dark style is on. Switch to Default, Clear or Tinted and Lampblack puts your custom icon back. Revert removes Lampblack's icon for good and restores yours.</p><p>To use a dark image of your own instead, right-click the app in Lampblack and choose <strong>Use Your Own Icon</strong>, or drop the image on it. A bare logo goes on macOS's dark plate, and a finished icon goes on as it is. You can add a light icon too.</p><p>One limit to know before you buy: if an update removes a custom icon you set in Finder while you're in the Default style, Lampblack doesn't restore it. Icons set with Use Your Own Icon stay through updates.</p>`,
          media: {
            src: '/lampblack/assets/lampblack-window.webp', w: 1760, h: 841,
            alt: 'Lampblack\'s window with a sidebar listing Ready, Applied, Custom Icons and Already Dark. The Ready list shows six apps, each with its current icon beside the dark icon it would get.',
            caption: 'Apps with your own custom icon are listed under Custom Icons in the sidebar until you include them.',
          },
        },
        {
          h: 'Which route fits',
          html: `<p>If you want your custom icons in light and a dark version of the same designs in the Dark style, Lampblack covers it. If you want two unrelated designs per app, a light one and a separate dark one you picked, give Lampblack both with Use Your Own Icon: it shows your dark one in the Dark style and your light one in the others. If you mostly want to browse for new art, look at <a href="${VS}replacicon/">Replacicon</a>.</p>`,
        },
      ],
      faq: [
        ['Why did my custom icon disappear?', '<p>Most likely the app updated. Updates that replace the app also replace the hidden file that holds the custom icon. Paste it again, or use a tool that watches for updates.</p>'],
        ['Will my custom icon get the glass look in the Clear style?', '<p>No. In Clear and Tinted, macOS restyles each app\'s own icon but draws a custom icon exactly as it is.</p>'],
        ['Can I use a dark icon I downloaded with Lampblack?', '<p>Yes. Right-click the app in Lampblack and choose Use Your Own Icon, or drop the image on it. A bare logo is set on macOS\'s dark plate, and a finished icon goes on as it is.</p>'],
        ['Does Replacicon switch icons with the icon style?', '<p>Its site doesn\'t list that. It sets one replacement icon per app. See <a href="/lampblack/vs/replacicon/">Lampblack vs Replacicon</a>.</p>'],
      ],
      related: ['mac-app-icons-not-dark', 'make-app-icons-dark-mac', 'replacicon'],
    },
  ],

  apps: APPS.map(appPage),

  vs: [
    {
      slug: 'replacicon',
      title: 'Replacicon or Lampblack for dark Mac app icons?',
      description: 'Replacicon swaps app icons for designs you pick. Lampblack makes dark icons from each app\'s own logo, for the Dark style only. Prices, features, which to pick.',
      h1: 'Lampblack vs Replacicon',
      crumb: 'Lampblack vs Replacicon',
      updated: '2026-12-01',
      answer: `<p>They solve different problems. Replacicon ($7.99 once) lets you pick a new icon for an app from thousands of community designs or your own files. Lampblack ($9 once) makes a dark version of each app's own icon, only for the apps macOS leaves bright, and shows it only in the Dark icon style. Want a different look? Replacicon. Want your apps' real icons, dark? Lampblack.</p>`,
      sections: [
        {
          h: 'Try the free route first',
          html: `<p>Before buying either, set System Settings › Appearance › Icon &amp; widget style to Dark. On macOS 26 and later that darkens most icons at no cost (<a href="${G}make-app-icons-dark-mac/">steps here</a>). For a single app, Finder's Get Info window can paste any image as a custom icon. Both apps below build on that same custom icon mechanism and add the parts Finder leaves to you.</p>`,
        },
        {
          h: 'Side by side',
          html: `<p>Facts only, from each product's own site.</p>`,
          table: {
            head: ['', 'Lampblack', 'Replacicon'],
            rows: [
              ['Price', '$9 once, license for 3 Macs', '$7.99 once'],
              ['Free trial', 'None', 'Not listed'],
              ['Runs on', 'macOS 26 Tahoe or later', 'macOS 13 Ventura or later, macOS 27 supported'],
              ['Where new icons come from', 'Made on your Mac from each app\'s own icon, or an image you choose; no AI', 'Online sources such as macosicons.com, your own files, or Apple Intelligence and Image Playground'],
              ['Which apps', 'Apps macOS leaves bright in the Dark style (skips Apple\'s apps and apps with a dark icon), plus any app you give your own icon', 'Any third-party app you choose'],
              ['Changes icons when the icon style changes', 'Yes, Dark style only', 'Not listed on its site'],
              ['Keeps icons after app updates', 'Yes', 'Yes'],
              ['Restore the original icon', 'Yes, one app or all', 'Yes'],
              ['Spots icons worth changing', 'Lists apps macOS leaves bright', 'Machine-learned models flag icons most in need of an update'],
              ['Apple Silicon and Intel', 'Both', 'Both'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://replacicon.app/">replacicon.app</a>. Lampblack facts from its <a href="/lampblack/">product page</a>.',
          },
        },
        {
          h: 'Where Replacicon is the better pick',
          html: `<ul><li><strong>You want different art.</strong> Old-style icons, themed sets, or an icon you drew. Replacicon finds alternatives for you. Lampblack only takes an image you already have.</li><li><strong>You don't use the Dark style.</strong> Lampblack is built for it. In Default, Clear or Tinted, apps show their own icons unless you gave one a light icon of your own. An icon you pick in Replacicon stays in place in every style.</li><li><strong>You're on a macOS version older than 26.</strong> Lampblack won't run there. Replacicon supports macOS 13 and later.</li><li><strong>You want older icons out of the "icon jail".</strong> Replacicon's site says it frees app icons from it on Tahoe and macOS 27. Lampblack doesn't address that.</li></ul>`,
        },
        {
          h: 'Where Lampblack is the better pick',
          html: `<ul><li><strong>You like your apps' icons as they are.</strong> Lampblack keeps each app's logo and sets it on the same dark plate macOS uses for its own dark icons, so the leftovers match the rest of the Dock. You don't browse for anything.</li><li><strong>You use Auto.</strong> Lampblack runs in the background and swaps icons when the style changes, so a Dock that goes dark at night stays consistent. The light icon comes back in the morning without you doing anything.</li><li><strong>You install apps often.</strong> An optional setting gives newly installed apps a dark icon automatically. It's off by default.</li></ul>`,
          media: {
            src: '/lampblack/assets/how/drive-dark.webp', w: 720, h: 720,
            alt: 'Google Drive\'s icon as Lampblack makes it: the original three-colored triangle logo on a dark rounded plate.',
            caption: 'Lampblack\'s icon for Google Drive: the app\'s own logo on macOS\'s dark plate.',
          },
        },
        {
          h: 'How they differ in use',
          html: `<p>Replacicon shows your installed apps with the alternative icons it found for each, in one place, and you click the one you want. You can filter to the apps in your Dock. The decision is yours, app by app.</p><p>Lampblack opens to a short list: only the apps macOS leaves bright, each showing its current icon beside the dark one it would get. Apps it isn't sure about start unticked with a reason. You press Apply. To write icons onto apps, it asks for Full Disk Access and a helper you approve once in System Settings › Login Items, and it restarts the Dock once when an app in the Dock changes.</p><p>We haven't tested the two apps on the same app. Lampblack skips apps that already carry a custom icon unless you include them from its Custom Icons list, so an icon you set elsewhere stays as it is by default. The <a href="${G}custom-app-icon-light-dark-mac/">custom icon guide</a> explains what happens when you do include one.</p>`,
        },
      ],
      faq: [
        ['Can Replacicon give me dark icons?', '<p>You can pick a dark design when one exists in its sources and apply it. Its site doesn\'t list swapping icons when the icon style changes, so a dark pick stays in place in the Default style too.</p>'],
        ['Does Lampblack have an icon library?', '<p>No. It makes each dark icon from the app\'s own icon on your Mac and doesn\'t download icons.</p>'],
        ['Is either one a subscription?', '<p>No. Lampblack is $9 once with a license for three Macs. Replacicon\'s site lists a one-time payment of $7.99.</p>'],
        ['Why do some apps need either tool at all?', '<p>macOS darkens many icons in the Dark style but leaves some bright. <a href="/lampblack/guides/mac-app-icons-not-dark/">Why some app icons don\'t turn dark</a> explains it.</p>'],
      ],
      related: ['mac-app-icons-not-dark', 'custom-app-icon-light-dark-mac', 'make-app-icons-dark-mac'],
    },
  ],
};
