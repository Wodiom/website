# Magicelk Labs — Design System

The brand and visual rules for magicelklabs.com. Follow this when editing any
page under this site. The voice is **built, precise, structural** (the studio
sells small engineered tools; Viaduct is literally named after a bridge).

## Name

Always **Magicelk Labs** — "Magicelk" is one word, capital M. Never "Magic Elk",
"MagicElk", or "magicelk labs".

Individual apps keep their own casing: **Spyglass**, **Viaduct**, **Lector**.

## Typography

- **Display (h1, h2, numerals, wordmarks):** Cabinet Grotesk, weights
  500/700/800. Headings weight 800, `letter-spacing:-.02em` to
  `-.025em`. No italics anywhere (the family has none; synthesized italics are
  banned).
- **Body / UI:** Inter on the root page, About, Viaduct, and the extensions
  pages; system stack (SF Pro) on Spyglass and Lector. h3 and smaller stay in
  the body family unless explicitly `font-display`.
- **Small caps / numerals / labels:** JetBrains Mono at 11–13px with
  `letter-spacing:.06em`–`.16em` for section labels, list numbers, and file
  extensions. Never for running text.
- **Loading:** `/assets/fonts.css` self-hosts the fonts from `/assets/fonts/`:
  Inter and JetBrains Mono as variable fonts (Latin subset) and Cabinet
  Grotesk 500/700/800 (Fontshare's files), all `font-display: swap`. A page
  links it as `/assets/fonts.css?v=N` ahead of its own CSS and preloads
  `cabinet-grotesk-800.woff2`, the headline face. The root page, About,
  Spyglass, Viaduct with its legal pages, and the extension hub and guides
  do, and load nothing from Google Fonts or Fontshare; neither host is in
  their CSP.
  Lector keeps its own Cabinet Grotesk 700/800 in `lector/assets/fonts/`.
  The variable fonts draw any weight a rule asks for, so set weights on
  purpose: `code` on the Viaduct pages is JetBrains Mono 500.
- Emphasis inside headings: color (brass or teal) + weight. Never a second
  family, never italic.

## Colors

Every page shares one construction: a near-black canvas, a surface ladder
(`--canvas` / `--surface` / `--elevated`, plus `--card` on the product pages),
hairlines at 7% white, and `--lip: inset 0 1px 0 rgba(255,255,255,.05)` on
every raised edge instead of a cast shadow.

The product pages tint the canvas toward their own accent so it reads as
lit rather than stuck on: Viaduct `#070908` (green-black) under teal
`#2DD4BF`, Spyglass `#0F1413` (the green-black of its Quick Look glass) under
brass `#B8945F` with `#EDC371` for brass text, Lector
`#0C0808` (maroon-black) under lectern red `#C0544F`, with `#E58A82` for red
text (the accent itself is 4.4:1 on the canvas) and vellum `#F8EAD2` ink.

The house page carries no accent at all, and that is the point. It is a shelf:
every app already has cover art, the covers hold all the colour, and the room
around them stays out of the way. Grey-black canvas `#0B0B0C`, surface
`#131315`, ivory `#F5F5F4`, body grey `#9A9A98`, muted grey `#7E7E7C`,
hairlines at 8% white, and nothing else. Links, buttons, and the mark are
ivory. Adding an app adds a cover, so it adds colour without touching the
theme. Muted is the darkest grey text may use: `#7E7E7C` is 4.8:1 on the
canvas and 4.6:1 under the About page's top tint, and anything darker fails
WCAG AA at the 11–14px sizes it is set in (the labels, the footer links).

**Committed color, not timid accents.** Viaduct's brand surfaces are drenched
in deep teal (`linear-gradient(168deg,#0F4D48,#093732)`, the `--band-top` /
`--band-bot` pair in `viaduct/assets/viaduct.css`). It floods the store act
the moment the install button flips, and fills the license card in pricing. The
rest of the page stays on the green-black canvas, so the flood is the one
colour event on the page. On-band text: near-white ink
`#F2FBF9`, body `#C6E3DE`, dim `#93C2BB`, bright accent `#6EE0D1`; on-band
primary buttons are white with dark-teal text.

One accent per page. Dark is the only mode the site has: tokens are declared
once in `:root` with `color-scheme:dark`, there is no light palette to override
and no `.dark` class to gate it. Anything that adapts to the reader's colour
scheme is a bug.

## Signature moves

- **Ruled structure.** Sections are organized by hairline rules: ledger-style
  feature rows (title 4-col / body 8-col), stat rows split by vertical rules,
  numbered columns.
- **Bare numerals.** Process steps use large bare Cabinet Grotesk numerals in
  the accent color, and index rows use small mono numbers. Never numbers
  inside circles or chips.
- **No closing band.** Product pages end on the FAQ, then the other apps, then
  the footer. The closing CTA band each page used to have (centered headline,
  Download and Buy) was cut: it repeated the hero's buttons, and the nav pill
  keeps Buy in reach at every scroll position. Do not add one back. The house
  page ends on the shelf.
- **Ported ambients, not decoration.** WebGL backgrounds are lifted from React
  Bits onto plain WebGL (no React, no ogl): one fullscreen triangle and one
  fragment program, recoloured to the page's own palette, parked by an
  IntersectionObserver whenever the section is off screen or the tab is in the
  background. Viaduct runs SideRays in the hero; the root page runs Threads in
  ivory at half opacity; Lector runs LightRays. None of them follows the
  cursor. The hero is something you read past, so the field drifts on its
  own clock and ignores the pointer.
  A WebGL hero asks for its context with `failIfMajorPerformanceCaveat` and
  also gives up when the renderer is a software rasterizer (SwiftShader,
  llvmpipe), because headless Chrome, which Lighthouse runs in, still hands
  out SwiftShader, and a shader on the CPU stalls the page. Without a GPU the
  hero keeps its static look, as under reduced motion. Viaduct's SideRays,
  the root page's Threads and Lector's LightRays all do this. The rays
  render at 0.75 canvas pixels per CSS pixel because a soft gradient scales up
  cleanly. The threads stay at up to 1.5x: their strands are one to three
  canvas pixels thick and break into dashes at any lower resolution.
- **Glass nav pill.** Every page's nav is the same floating pill with the
  GlassSurface displacement map (`#nav-glass`), Chromium-gated behind
  `html.glassy`, plain `backdrop-filter: blur()` everywhere else. The product
  pages draw it as a 16px-cornered bar; the root page keeps the full capsule.
  Every Viaduct page (product, extension guides, legal) loads the one copy in
  `viaduct/assets/nav.{css,js}`; `nav.js` injects the filter itself, so a page
  only needs the `<header id="nav" class="nav">` markup, the two files, and
  `.btn-teal`/`.btn-ghost` of its own.
- **Buttons.** Every product page uses the same fully rounded pills:
  `.btn-ghost` (lit pane) for Download and the page's accent (`.btn-teal`,
  `.btn-red`, `.btn-brass`) for buying, in three sizes (`.btn-sm` 13.5px in
  the nav, `.btn-lg` 15px in the hero, `.btn-block` full width in pricing).
  The nav pill ends with a small ghost Download and a small accent Buy
  (Download hides under 720px); the hero pairs the same two at large size.
  On Viaduct both Buy links go to `/viaduct/#pricing`: two cards, Free and
  the Safari license, and under them one quieter row for Mixed, the license
  that also unlocks Lavaduct (the Firefox app, on its own page at
  `/lavaduct/`). The Safari license is the premium card: the only one on the
  teal band, with the white on-band button and 12px more height above and
  below from 721px up. It has no coloured glow under it; a coloured shadow on
  a dark page reads as generated. Free stays on the plain surface. Both cards
  list the same things in the same order, one line each, so the rows line up:
  conversions, whether extensions are kept, Web Store updates. What Free
  leaves out is a crossed row in that slot ("Removed after 7 days", "No Web
  Store updates"). The Mixed row has no card fill, only a hairline frame, a
  smaller price and a ghost button, so it reads as the second choice; its one
  line is also the page's only pointer for Firefox users. Phones get one
  column, with Mixed's price and button side by side under its line.
- **FAQ rows.** Spyglass, Lector, Viaduct and the extension guides end their
  content on a FAQ of `<details>` rows split by hairlines, each with a chevron
  that turns when it opens. The vertical padding sits on the `<summary>`, not
  on the `<details>`, so a tap anywhere in the row opens it. With the padding
  on `<details>`, only the 26px line of text took the tap.
- **Film grain.** `body::after` at roughly 3% opacity over the whole page, so
  large near-black areas do not band.

## Banned (AI tells — do not reintroduce)

- Gradient-stroke "glow" borders on cards (`.glow-*` masks).
- Radial glow blobs / "crown" halos behind heroes.
- Glassmorphism frames as decoration. The nav pill is the only sanctioned
  backdrop-filter surface.
- Icon-in-rounded-tile bento grids; identical card grids.
- Progress bars with filled tracks as marketing viz.
- Traffic-light dots on fake windows/terminals.
- Floating/looping decorative animation. Two exceptions, both ambient lighting
  rather than moving objects: the `data-mm-ambient` band drift and the ported
  WebGL hero fields.
- Em dashes in visible copy (titles/og tags exempt).
- Italic display type; serif display type.

## Layout

- Content column: `max-width:1120px` (root), `680px` (the legal pages), or
  `max-w-6xl` (product pages); 24px side padding.
- Legal pages (privacy, terms, security, license) wear their product's
  tokens, not a neutral grey: the same canvas, Inter body, Cabinet Grotesk
  headings, accent links and grain as the product page. Viaduct's carry the
  product nav; Lector's still use a back link with Download and Buy pills. No
  `<hr>` before the footer; footer.js draws its own rule.
- Root: a headline, one line under it, and the shelf. Nothing else. Every
  other block that has been tried here (stat ledger, fact rail, tenet list,
  approach paragraph, closing CTA band) restated the pricing or the pitch a
  second time and was cut. The whole page is 84 words.
- Section headers: left-aligned h2, optional hairline `border-top` rule above.
- Viaduct's guides (extension guides, topic guides, the general guide, the
  hub) share one page built by `viaduct/extensions/build.js` on the product
  page's system. The head holds only the crumb, a large h1 and one sentence.
  Straight after it comes the demonstration, the page's one peak: the
  numbered steps on the lead side and a real recording framed on the trail
  side, a scroll-craft `scrub` act (span 2.4, no dwell) on desktop. The steps
  are the recording's chapters: `viaduct/assets/guide.js` lights the step the
  footage is on, and a step's number is a button that takes the recording to
  that moment (on desktop by scrolling to where the engine puts it). Phones
  and reduced motion get a plain `<video>` instead, decided before the engine
  mounts: phones play the `-phone` cut muted on a loop while it is on screen,
  reduced motion shows controls. Where the recording isn't the page's own
  extension, one line under it says what it shows. After it, at most two 4/8
  ledger rows, the FAQ (the price is one answer in it), and the other guides
  as one line. No facts strip, callout cards, icons in the head, category
  eyebrow, closing price band or link arrows. The "Updated" date sits at the
  foot beside the trademark note. Only the hub has no recording; it is a
  catalogue, with each extension's icon in its tables.

### The shelf

Apps are shown as cover art, two across and one across under 820px. Each cover
is a 1200x630 webp in `assets/<app>-cover.webp`, encoded from the media-kit PNG
with `cwebp -q 86`. Under each cover sits the app name and one sentence, and
nothing else. No index number, no price: the covers are the index, and the
price belongs on the product page where you can act on it.

To add an app, copy one `<a class="book">` and change the cover, the name, the
sentence, and the href. Nothing else. The grid reflows on its own.

### More from Magicelk Labs

Each product page ends with the other apps as shelf covers, between the FAQ
and the footer, so a visitor on one app can find the rest.
`assets/footer.js` renders it when the script tag carries `data-more="1"`,
from its own `APPS` list minus the app named by `data-product`. Same cover,
name and sentence as the shelf; hover is a 2px lift. Legal pages and the
extension guides do not carry it. A new app is one entry in `APPS` plus one
`<a class="book">` on the root shelf. The footer's "Magicelk Labs" links home.

## Motion

The root page runs Apple-grade scroll choreography via GSAP 3.13
(+ ScrollTrigger + SplitText, jsDelivr CDN) driven by the shared runtime
**`/assets/motion.js`**. Pages opt elements in with data attributes:

- `data-mm="lines"` masked line-by-line headline reveal (SplitText);
  `data-mm="rise" / "fade" / "media"` for blocks and screenshots;
  `data-mm-load` runs at load (above the fold), otherwise on scroll-enter.
- `data-mm-stagger` staggers direct children; `data-mm-parallax` slow drift;
  `data-mm-counter` count-up numerals.
- `data-mm-replay` on a section: entrances inside re-run every time it
  scrolls back into view; default is once.
- `data-mm-pin` + `data-mm-pin-stage/-item/-panel`: pinned walkthroughs.
  Pin engages only ≥1024px + fine pointer; below that the CSS fallback is a
  static stack with per-panel captions.

Continuous "premium" layer (all fine-pointer-gated, all dead under reduced
motion):

- **Lenis inertial scroll** (CDN, wired into GSAP's ticker; anchors route
  through `lenis.scrollTo`).
- `data-mm-ambient="teal|brass"`: two soft light orbs drift slowly inside
  brand bands. This is the ONE sanctioned looping animation; it is band
  luminance, not floating decoration. Keep opacity ≤ .15.
- `data-mm-scrub`: hero media settles smaller as it scrolls away (nest it
  inside the entrance element, never on the same node).
- `data-mm-tilt`: ±4.5° pointer tilt on framed media.
- `data-mm-magnet`: cursor-magnetic primary CTAs.
- `data-mm-spot="teal|brass"`: cursor spotlight wash on cards.
- `.mm-progress`: scroll-progress hairline (accent color), sitting under the
  nav on the product pages. The root page does not use it.

The Threads hero field lives in the root page's own inline script rather than
motion.js, because no other page uses it.

Lector, Viaduct and Spyglass do not use motion.js. Their scroll acts run on the
scroll-craft engine, copied into each app's `assets/scrollcraft.{css,js}` and
never edited; each page's own choreography is in its own
`assets/<app>.{css,js}`. The engine publishes each act's progress as `--sc-p`
and the pages drive their bespoke moves from that in CSS.

Lector: clips scrubbed by the wheel, the pinned example drum, the keycap
pause. Its hero lamp is React Bits' LightRays ported to plain WebGL, and its
headline arrives in Japanese and scrambles into English letter by letter.
Cabinet Grotesk is self-hosted there (`lector/assets/fonts/`). The demo clip
right under the hero would otherwise download alongside the page, so
`lector.js` holds its sources in `data-src` and `data-src-mobile`, which the
engine doesn't read, and hands them to the engine (as `data-sc-src` and
`data-sc-src-mobile`) at the window `load` event or on the reader's first
scroll, tap or key press. With Save-Data on, only the reader's first move
starts it; under reduced motion it never loads.

Viaduct follows one real extension, Dark Reader, through the page:

- **Hero:** a centred headline under SideRays (React Bits, plain WebGL, in
  `viaduct.js`), Download and Buy. No product imagery; a layered
  two-screenshot hero was tried and rejected.
- **The store act (`#how`, pinned, the page's peak):** the real Dark Reader
  listing, captured from headless Chrome, which gets the same "Switch to
  Chrome?" card, banner and disabled button that Safari does. The capture is
  cut into planes: header, banner, listing, and the card. The install button
  is markup over the space the capture left empty. The card is dismissed, the
  button lifts out of the page, its word rolls from Chrome to Safari letter by
  letter, the teal band floods in, the button settles back, and then the
  banner fades and the listing (with the button) moves up into its place,
  because with Viaduct installed the page has nothing to nag about. All of it
  is CSS keyed off `--sc-p`; the timings are listed at the top of the `.flip`
  block in `viaduct.css`. `viaduct.js` measures where the lifted button
  travels to and each word's width, so the label stays centred while the
  cell narrows from "Chrome" to "Safari".

- **The install (after the store act, scrubbed):** the media kit's
  `viaduct-install-from-chrome-web-store.mp4`, scrubbed by the wheel: Add to
  Safari clicked, the build, "Installed", Remove from Safari, Dark Reader's
  popup. A scrub clip plays across the stage's whole time on screen, so the
  clip holds its first frame 3.3s and its last 4.4s longer than the
  recording; with `data-sc-span="3"` that puts the click at the start of the
  pin (p ≈ 0.05) and the popup near its end (p ≈ 0.89), and the captions are
  keyed to those moments. Change the span and the holds have to be redone.
- **Compatibility:** each break is struck through and answered as its row
  enters the viewport (`data-sc-in`).
- **Not just Dark Reader (`#extensions`):** one frame plays the recordings of
  22 more extensions back to back (`viaduct/assets/install/<slug>.mp4`, the
  same clips their guides scrub), muted, then wraps to the first. Under it is
  a row of their icons: the one playing is lit, with a teal bar that fills as
  its recording runs, and pressing any icon jumps there. On phones and touch
  screens the icons keep a 44px tap size and the row scrolls sideways, kept
  centred on the one playing. Nothing loads until the frame is on screen; it
  pauses off screen and in a hidden tab, and with reduced motion or Save-Data
  it shows controls and never starts on its own. Each icon is a link to its
  guide in the markup; `viaduct.js` turns it into a button, and a click with
  a modifier key still opens the guide.
- **Features:** the heading sticks while the numbered rows scroll past it.
  The grid must stretch its items (no `align-items: start`), or the sticky
  heading's container is no taller than the heading and it never moves.

Under reduced motion the hero rays are off, the flip still happens as a
crossfade (colour, band and word change with scroll; nothing travels), the
listing moves up in one step rather than sliding, and the install clip never
loads: its still is the last frame, with the popup open.

Spyglass: the page's own behaviour is in `spyglass/assets/spyglass.{css,js}`.

- **Background:** the brand's Quick Look glass, obsidian `#0F1413` grading up
  to `#1B2422` behind the lens, under the film grain. Brass `#B8945F` fills
  and `#EDC371` text accents, as in the media kit's BRAND.md.
- **The lens (`#what`, pinned, the page's peak):** the headline sits beside a
  brass-rimmed lens with the Markdown preview already in it. Scrolling moves
  fourteen objects (thirteen formats, then Google Drive, which ends the act)
  through the lens: each Finder icon queues to the right and fades as it
  crosses the rim, and as it does its real preview fades in inside the glass
  over the previous one, settling from a 6% zoom. Each `<figure>` says where
  the lens looks (`data-focus`, fractions of width and height) and how much it
  magnifies (`data-zoom`, preview height over lens diameter, default 1.3).
  Pick the focus where the circle is full of content: the list previews
  (Archives, Packages, Folders) keep everything in their top-left corner and
  showed an empty circle when centred, so they sit at `0 0` with zoom 1.6,
  and the Drive card uses zoom 1 so its whole title fits. The previews live
  inside the lens element, which clips them to its circle with
  `overflow: hidden`. The label beside the lens follows one schema: name,
  extensions, one fact. An index of the fourteen names along the bottom jumps
  to each object. The lens follows the scroll linearly from the first pixel
  to the last: objects settle through fade timing (each label holds while its
  object is nearest the glass and swaps halfway to the next), never by
  slowing the scroll down. Two earlier versions eased the scroll to a stop or
  near-stop at every object and sped up between them, which felt like the
  page sticking and then jumping. Blurred Finder icons behind the lens and
  above it move at 0.22x and 1.05x the queue's speed for depth; the far plane
  is masked off the text column. Their blur is baked into the sprites, never
  a CSS `filter`: blurring 28 moving layers at runtime made Chrome drop about
  40% of frames while scrolling the lens. Anything that moves on this page
  animates only `transform` and `opacity`.

  Keep everything in the lens moving at about scroll speed or slower. The
  first draft slid each preview the full width of the lens, which moved it up
  to 8x faster than the scroll: at Safari's 60Hz animation rate that is a jump
  of hundreds of pixels per frame, and the text in the screenshots strobed
  however fast the page rendered. The previews now drift at most 0.3 of the
  lens radius per object.
- **Google Drive (`#drive`, pinned):** the same `.gdoc` three ways, as real
  Quick Look windows: the JSON stub, then an upward wipe to the free card,
  then an iris onto the rendered document, each with its caption.
- **Settings (`#features`):** the copy beside the real Settings window, the
  Formats pane in front of the Appearance pane, captured from Spyglass 2.0
  (`spyglass/assets/settings/{formats,appearance}.webp`, 999×896, alpha).
- **Privacy (`#privacy`):** one centred statement and one line on the hero's
  glass grade, nothing else. The Drive plan's Google access and what the Buy
  link carries are in the privacy policy, linked from the footer.
- Those, pricing and the FAQ enter with `data-sc-in`.

Both pins run wherever the screen can hold them and motion is allowed, touch
or not: the wide layout at 1024px and up, 620px tall, and an upright one
(`html.tall`) below 1024px held portrait, 500px tall or more. `spyglass.js`
decides once, before the engine mounts: it adds `html.lens.pin` (plus
`html.tall`) and promotes the page's `data-pin-*` attributes to `data-sc-*`,
taking `data-tall-*` instead where the upright layout has its own timing. A
rotation or resize that crosses into another mode reloads the page. Landscape
phones and reduced motion get the same markup as a static catalogue (icon,
label, full preview per object, under a lens showing the Markdown preview)
with the Drive act as the three windows stacked with their captions.

Upright, the headline and then each label take a band under the nav, and
`spyglass.js` sizes the lens to the room left below it (`--tt`, `--r`, `--ic`
for the icon size), left on the text column so the icons queue in from the
right edge. The near plane passes along the bottom edge instead of the top,
the far plane is masked off the text band, and the index is hidden. A phone
lens is about half the desktop one, so non-card previews are drawn up to 1.6x
closer (scaled to 240px over the lens radius) to keep their text readable; a
tablet's lens needs no boost. In the Drive act the heading gives way to the
captions in that same band (`data-tall-cue`, span 3.2) and the windows share
one frame below it, centred in the remaining height.

At 640px and below, full screenshots would shrink past reading size, so they
crop. In the static catalogue the hero lens is hidden and the formats become
a horizontal scroll-snap rail of window cards (surface panel, 4:3 preview
inset 6px, icon and label, the next card peeking in), each preview starting
at the top of the window, at the `data-focus` x, a little closer than the
full window; a pager under the rail (count plus previous and next) is wired
by `spyglass.js` and hidden without it. The Drive windows sit in `.dv-shot`
frames cropped to the stub's JSON line, the card's title and the doc's
heading; pinned, the card and doc share a 1.25 frame and the stub keeps its
strip at the top of it. Settings shows only the Formats pane, cropped to its
switch list. One container-query crop drives all of these: `spyglass.js`
copies each preview's `data-focus`, `data-zoom` and image size into `--fx`,
`--fy`, `--z` and `--ar`, and frames set `--fa` (frame aspect) inline.

Safety contract: an inline head script adds `html.mm` (skipped under
`prefers-reduced-motion`) and CSS hides `[data-mm]` only under that class;
motion.js reveals everything, and a 2s failsafe strips the class if GSAP never
arrives. motion.js also neutralizes CSS `scroll-behavior:smooth` during
ScrollTrigger refresh, pauses Lenis while ScrollTrigger measures, and calls
`ScrollTrigger.sort()` before refresh (pins are created after entrance
triggers; without the sort, everything below a pin fires ~2000px early).
Re-refreshes on `load`. Only the load-time hero (`data-mm="lines"` and the
other `data-mm-load` entrances) waits for the fonts (up to 900ms), because
SplitText needs the final line breaks; scroll entrances such as the shelf
start as soon as motion.js runs, so the first cover (the page's LCP image) isn't
held back by the fonts. The GSAP scripts and motion.js load with `defer`.
Videos pause off-screen and gain controls (no autoplay/loop) under reduced
motion. Hover stays 1–2px lifts; no other decorative loops beyond the ambient
band light.

## App facts (source of truth: Google Drive media kits)

**Spyglass** — Better Quick Look for your Mac, including Google Drive. Press
Space on Markdown, code, JSON, notebooks, diffs, SQLite, TSV and JSON Lines,
archives, packages, apps, binaries, folders, torrents or Google Drive files and
see what's inside. CSV and `.txt` stay with Apple's preview. Every format is
free for 7 days; Spyglass Pro is $12 once; Spyglass Drive is $4/month and
adds rendered Google Drive previews and thumbnails. The Drive
info card is free for everyone, and 1.0 buyers get Spyglass Drive for life.
macOS 14+.

**Viaduct** — Run Chrome extensions in Safari. Drop in a `.zip`, `.crx`, or
unpacked folder, or click Add to Safari on the Chrome Web Store; Viaduct
converts, signs, and installs it into Safari. Free for 2 conversions, which
Viaduct removes after 7 days; then a one-time Safari license for $19
(unlimited, keeps extensions installed, opt-in weekly Web Store updates).
Mixed, $29, also unlocks Lavaduct, the Firefox app; Firefox keys unlock
Lavaduct only. macOS 13+.

**Lector** — Copy or translate any text on your Mac's screen. ⌘⇧2 copies the
text under a crosshair; ⌘⇧1 paints the translation over the original, in
place. Reads Latin, CJK, Cyrillic plus Hebrew, Arabic, the Indic scripts and
more (Apple Vision + bundled Tesseract); translates on the Mac (Apple
Translation + offline Opus-MT packs). Free: 100 grabs and 10 translations a
month. Text $9 one-time (unlimited grabs, 30 translations/month). Translate
$15 one-time (unlimited, plus live translation in beta). Upgrade $6. macOS 15+.

## Assets

- `spyglass/assets/spyglass-appicon-dark-320.png` — Spyglass icon.
- `viaduct/assets/viaduct-icon-dark.png` — Viaduct icon (256px, web).
- `lector/assets/lector-appicon-dark-320.png` — Lector icon (favicon, touch
  icon, manifest); `lector/assets/lector-mark.png` is the lectern alone, for
  the nav pill.
- `assets/spyglass-cover.webp`, `assets/viaduct-cover.webp` and
  `assets/lector-cover.webp` (1200×630) are the shelf covers on the root page, encoded from the media-kit social cards
  with `cwebp -q 86`. A new app needs one at the same size.
- **The mark** is an elk rack rising from a single stem: two beams sweeping up
  and outward, five prongs a side, joined at one point above a short stem. No
  letterform, deliberately. An `M` sitting 9px from the word "Magicelk Labs"
  says the same thing twice; a crest beside the wordmark is a lockup. It ships
  as a 44-vertex polygon, mirror-symmetric to the coordinate, and carries no
  rounded-tile container anywhere we draw one.
  - `assets/mark.svg` — ivory, containerless. The nav pill and any in-page use.
  - `assets/favicon.svg` — same path over the page canvas baked in as a field,
    so the icon still reads on a light tab bar. For `<link rel="icon">`
    **only**: in a page the field would sit as a square behind the nav pill.
  - `assets/touch-icon.svg` → `assets/favicon.png` (512×512) for
    `apple-touch-icon`. Full bleed with square corners and the rack inset to
    76%: iOS applies its own rounded mask, so drawing one here double-rounds it,
    and the field is baked in the same way.
  - The rack needs roughly 28px to read. That is why the nav glyph is 28 and not
    the 22 it was built at. At 16px it is a texture rather than a legible rack,
    which is true of any mark at that size.
- Media-kit screenshots (source: Google Drive → "My Drive/media kits", mounted
  locally) converted with `cwebp -q 82 -resize 1800 0`. Every shot is captured
  with the app in dark mode; the `-dark` suffix is history, there is no second
  variant to swap to.
  - `spyglass/assets/formats/<format>-{2000,1000}.webp` (16:10) are the
    previews in the lens, encoded from the media kit's `mediakit/screenshots/` dark
    renders (converted from Display P3 to sRGB first) with
    `cwebp -q 82 -m 6 -sharp_yuv -resize 2000 0` and `-resize 1000 0`; the
    page serves them through `srcset`.
  - `spyglass/assets/drive/{stub,card,doc}.webp` (1200×953, alpha) are full
    Quick Look windows of one `.gdoc` from the media kit: the raw JSON stub,
    the free card and the rendered document. The stub capture was a taller
    window; its empty middle is cut so all three share one size. The card's
    owner line reads the support address, the same one the file's JSON
    carries. Keep personal accounts out of these.
  - `spyglass/assets/files/*.webp` (256×256, alpha) are the Finder icons for
    each format, exported from macOS. Types macOS draws as a blank page get
    the extension stamped on in the system face, the way Finder labels
    SQLite or Swift.
  - `spyglass/assets/files/soft/<name>-{far,deep,near}.webp` are those icons
    pre-blurred for the lens's depth planes, padded so the halo isn't clipped
    (the icon fills the middle 1/1.4 of a far or deep sprite, 1/1.5 of a near
    one, and `spyglass.js` sizes them to match). Gaussian sigma is 6.5%
    (far), 11% (deep) and 5.7% (near, also darkened to 62%) of the icon size,
    matching the CSS blurs they replace.
  - `viaduct/assets/viaduct-{main,developer}-dark.webp` and
    `viaduct-step-{select,convert,succeed}-dark.webp` (1800×1324).
    `viaduct-main-dark.webp` is the exception: re-encoded at 1400×848, cropped
    to the window rect and trimmed below the Choose extension button, because
    the app's own empty space below it was half the height of the slot.
  - `viaduct/assets/viaduct-store-install.mp4` (900×614) + poster: the old
    uncut Chrome-Web-Store-to-Safari install capture. Not on the page: the
    store and the app have both changed since it was recorded.
  - `viaduct/assets/viaduct-install.mp4` (1440×810) and `-m.mp4` (854×480):
    the media kit's `videos/viaduct-install-from-chrome-web-store.mp4`, padded
    and encoded for scrubbing at 20fps, no audio:
    `ffmpeg -i <src> -an -vf "tpad=start_mode=clone:start_duration=3.3:stop_mode=clone:stop_duration=4.4,fps=20,scale=1440:810:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -tune stillimage -crf 25 -g 10 -keyint_min 10 -sc_threshold 0 -movflags +faststart viaduct-install.mp4`
    (phone: `scale=854:480`, `-crf 27 -g 8 -keyint_min 8`).
    `viaduct-install-poster.webp` and `viaduct-install-end.webp` are its first
    and last frames. The poster also illustrates the Viaduct route on the
    general guide (`/viaduct/extensions/chrome-extensions-in-safari/`).
  - `viaduct/assets/viaduct-store-{top,banner,body}.webp` (2800 wide),
    `viaduct-store-listing-m.webp` (1136×362, the title block for phones) and
    `viaduct-store-nag.webp` (696×437): the Dark Reader listing on the Chrome
    Web Store, captured at 1440×900 @2x in headless Chrome, which the store
    treats like Safari, with the card and the install button hidden. `top` and
    `banner` are rows 0-224 and 224-480 of that shot; `body` is rows 224-1160
    of a second shot with the banner removed from layout, so the listing in it
    sits 128 CSS px higher. The card is cut from a third shot at its own box.
    Every position in the `.flip` CSS (plane offsets, the 128px shift, the
    button and the card) is in units of that 1400px-wide crop, so a re-capture
    has to re-measure them.
  - `viaduct/assets/viaduct-dark-reader-safari.webp` (1400×1071): Dark Reader
    running in Safari, shown on the Dark Reader guide. From the media kit's
    `viaduct-safari-extension-running.png`, converted to sRGB, cropped to its
    top-left 1700×1300, then `cwebp -q 82 -m 6 -sharp_yuv -resize 1400 0`.
  - `viaduct/assets/viaduct-drop.mp4` (1260×940) + `-poster.webp` (first
    frame): the media kit's `videos/viaduct-drop-and-convert.mp4`, cropped to
    the window below its title bar (`crop=1260:940:330:90`), first frame held
    0.8s and last 1.5s, then encoded for scrubbing as `encode.sh` does (`-g 8
    -crf 21` at native height). The demonstration on the file guides and the
    uBlock Origin, ClearURLs and xBrowserSync guides.
  - `viaduct/assets/viaduct-batch.mp4` (1388×1016) + `-poster.webp`: the media
    kit's `videos/viaduct_twp.mp4` below its title bar
    (`crop=1388:1016:12:52`), seconds 3 to 15 of the build compressed 4x, last
    frame held 1.2s, same encode. The demonstration on the Chrome and Arc
    moving guides.
  - `viaduct/assets/viaduct-{install,drop,batch}-phone.mp4` (960×720, 640×720,
    686×720) + `-phone-poster.webp`: the phone cuts the guides play, cropped in
    on the action so the UI reads at phone width (install: the media kit
    original with the same holds as `viaduct-install.mp4`,
    `crop=1440:1080:230:0`; drop `crop=800:900:230:0`; batch
    `crop=810:850:290:150`), 720 high, `-crf 26 -g 20` since phones play them
    rather than scrub them. `viaduct-install-m.mp4` stays the product page's.
  - The step times each recording is annotated with live in `VIDEOS` in
    build.js; a re-encode that shifts the footage has to re-read them.
  - `viaduct/assets/install/<slug>{,-phone}.mp4` + `-poster.webp`: each
    extension guide's own install, recorded in Safari by clicking Add to
    Safari on the extension's store listing and letting Viaduct build it.
    Captured with ScreenCaptureKit filtered to Safari's windows only (a
    1280×720 pt window at 2x), so nothing else on screen can show. While a
    window is captured macOS swaps its traffic lights for a capture badge, so
    the encode pastes the lights back from a still of the same window, and
    covers the store's signed-in avatar with the header colour
    (`drawbox=x=2438:y=118:w=102:h=102:color=0x111111`). Desktop cut
    1440×810, 20 fps, `-crf 27 -g 10`; phone cut `crop=1000:562:1440:240`
    (the store button and the progress card; `x=980` for Return YouTube
    Dislike, whose listing has a sidebar) at 960×540, `-g 20`; posters are
    each cut's first frame. Kit masters (1920×1080, `-crf 18`) are in the
    media kit's `videos/extensions/`. The three off-store extensions (uBlock
    Origin, ClearURLs, xBrowserSync) were recorded instead in Viaduct 1.4.0's
    window (630×470 pt below the title bar, cursor shown) as the developer's
    release .zip is dragged from Finder onto it and Convert & Install is
    clicked: desktop cut 1260×940 at capture size, phone cut
    `crop=900:940:180:0` (the drop zone) at 690×720. Kit masters stay at
    1260×940. `viaduct/extensions/recordings.json` holds each cut's step
    times (click and Installed card, or drop and Installed), which build.js
    reads; a guide without an entry plays the Dark Reader install with a line
    saying so. Only Dark Reader's own guide has none, since that recording is
    its install.
  - `viaduct/assets/icons/<slug>.webp` (128×128, alpha): each extension's own
    icon, the largest one its Chrome Web Store package declares (from the
    project's GitHub repo for uBlock Origin, ClearURLs, xBrowserSync and
    Refined GitHub, whose store packages didn't download), then
    `cwebp -q 90 -alpha_q 100 -m 6 -resize 128 128`. Shown at 32px in the hub's
    tables.
- The CLI pages' hero arch (`viaduct-cli/index.html`, `lavaduct-cli/index.html`,
  inline `<svg class="arch">`): the app icon redrawn in JetBrains Mono, 48
  columns by 24 rows of `@ % +`, one `<text>` per row. Each row's left half is
  computed from the icon's geometry and mirrored, so it is exactly symmetric.
  Both apps share the arch, so both pages carry the same rows; `--t1` to `--t3`
  in `assets/cli/cli.css` colour it in each app's tones (Viaduct's teals,
  Lavaduct's lava). Generated by `brand/viaduct-cli/ascii/gen.py` in the
  workspace, outside this repo; paste its `arch-48-dense.svg.html` over the
  old `<svg>`.
- Each CLI page's terminal holds real output of `--analyze` on Dark Reader's
  Web Store package: `viaduct dark-reader.zip --analyze`, and `lavaduct
  dark-reader.zip --addon-id dark-reader@example.com --analyze` (the default
  ID carries a salt from the machine that ran it). Re-capture it when the
  analyzer's wording changes.

## Build

Static, zero build step, except `viaduct/extensions/build.js` which generates
the 29 extension guides, the general guide (`chrome-extensions-in-safari/`),
the hub (one compatibility table per category, then the topic guides), the six
topic guides in `viaduct/guides/` and the sitemap: `node build.js` after
editing it. The topic guides use the extension guides' page, with their own
body, a "Viaduct / <guide>" breadcrumb and no hub crumb.
Each guide prints an "Updated" date at its foot, and uses the same date as its
JSON-LD `dateModified` and its sitemap `lastmod`: the date of the last commit
that touched the guide's file. A changed guide shows its new date only after
it is committed and build.js runs again.

`assets/cli/build.mjs` renders the command-line tools' docs from their GitHub
wikis: the Viaduct-CLI wiki into `viaduct-cli/docs/` and the Lavaduct wiki
into `lavaduct-cli/docs/`. One page per wiki page in the CLI pages' docs shell
(sidebar from `_Sidebar.md`, "On this page", previous and next); the wiki's
Home is `docs/`, which every "Start using" button opens. The wikis stay the
source; edit them, then `node assets/cli/build.mjs` and
`node viaduct/extensions/build.js` (the sitemap lists whatever docs pages
exist). Markdown goes through the vendored `assets/cli/vendor/marked.esm.js`.
Mermaid blocks are rendered once to SVG in each tool's `docs/_diagrams/` (in
that tool's palette, SVG text labels) and shown as `<img>`, so neither the
page's CSS nor the diagram's leaks into the other; only a new or changed
diagram needs `mermaid-isomorphic` and Playwright's Chromium.
