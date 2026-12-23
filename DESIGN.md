# Wodiom — Design System

The brand and visual rules for wodiom.com. Follow this when editing any
page under this site. The voice is **built, precise, structural** (the studio
sells small engineered tools; Viaduct is literally named after a bridge).

## Name

Always **Wodiom**: one word, capital W. The wordmark in the studio pages'
nav is "Wodiom" in Satoshi Bold (Fontshare, ITF Free Font License,
which allows wordmarks), tracked `-.025em` and outlined to one SVG path, so
no font file loads. Its height is 28px, or 24px under 640px. Everywhere else
(titles, alt text and structured data included) the name is written Wodiom.

The studio used to be Magicelk Labs. That name survives in three places on
purpose: "Wodiom, formerly Magicelk Labs" in each app's Terms, one line on
About, and `alternateName` in the studio pages' structured data. Addresses
that still carry it (the domain, the GitHub account, the Polar purchases
page, the npm packages) are real addresses and change only when the thing
they point at moves.

Individual apps keep their own casing: **Spyglass**, **Viaduct**, **Lavaduct**, **Lector**, **Lampblack**.

## Typography

- **Display (h1, h2, numerals, wordmarks):** Cabinet Grotesk, weights
  500/700/800. Headings weight 800, `letter-spacing:-.02em` to
  `-.025em`. No italics anywhere (the family has none; synthesized italics are
  banned).
- **Body / UI:** Inter on Viaduct and the extensions
  pages; system stack (SF Pro) on Spyglass and Lector. h3 and smaller stay in
  the body family unless explicitly `font-display`.
- **Small caps / numerals / labels:** JetBrains Mono at 11–13px with
  `letter-spacing:.06em`–`.16em` for section labels, list numbers, and file
  extensions. Never for running text.
- **Loading:** `/assets/fonts.css` self-hosts the fonts from `/assets/fonts/`:
  Inter and JetBrains Mono as variable fonts (Latin subset) and Cabinet
  Grotesk 500/700/800 (Fontshare's files), all `font-display: swap`. A page
  links it as `/assets/fonts.css?v=N` ahead of its own CSS and preloads
  `cabinet-grotesk-800.woff2`, the headline face. Spyglass, Viaduct with
  its legal pages, and the extension hub and guides
  do, and load nothing from Google Fonts or Fontshare; neither host is in
  their CSP.
  Lector keeps its own Cabinet Grotesk 700/800 in `lector/assets/fonts/`.
  The variable fonts draw any weight a rule asks for, so set weights on
  purpose: `code` on the Viaduct pages is JetBrains Mono 500.
- **The studio pages** (`/`, `/about/`, 404) use none of the above. Their one
  family is Switzer, Fontshare's variable file in
  `assets/fonts/switzer-variable.woff2`. Its face is declared in
  `assets/studio.css` rather than fonts.css, because no other page uses it
  and those pages skip fonts.css altogether. Weight 420 for the panel
  headline, 300 for the pillars, 500 for app names (sentence case), 400
  for everything else. Labels and nav links are capitals tracked `.16em` to
  `.17em`; running text is sentence case.
- Emphasis inside headings: color (brass or teal) + weight. Never a second
  family, never italic.

## Colors

The product pages share one construction: a near-black canvas, a surface ladder
(`--canvas` / `--surface` / `--elevated`, plus `--card` on the product pages),
hairlines at 7% white, and `--lip: inset 0 1px 0 rgba(255,255,255,.05)` on
every raised edge instead of a cast shadow.

The product pages tint the canvas toward their own accent so it reads as
lit rather than stuck on: Viaduct `#070908` (green-black) under teal
`#2DD4BF`, Spyglass `#0F1413` (the green-black of its Quick Look glass) under
brass `#B8945F` with `#EDC371` for brass text, Lector
`#0C0808` (maroon-black) under lectern red `#C0544F`, with `#E58A82` for red
text (the accent itself is 4.4:1 on the canvas) and vellum `#F8EAD2` ink.
Lavaduct `#0F0907` (brown-black, toward the icon's ember tile) under lava
`#EF7A3B`, the app's own dark-mode primary, with `#1F0A05` text on it.
Lampblack `#0B0A08` (soot, tinted toward the lamp's bronze) under wool-white
`#EDE6D8`, which is its ink, its buttons and its only highlight. It has no
colour accent: the app icons on the page carry the colour.

Lavaduct's page has a temperature. `--heat` on the root is 1 except in the
restart act, where `lavaduct.js` lowers it to 0 while Firefox is closed and
raises it as the add-ons come back. `--canvas`, `--surface` and `--lava` are
`color-mix()`es between their hot values and basalt (`#0A0B0C`, `#111214`,
`#8C8681`), so the canvas, every accent and the nav's Buy button cool and heat
together. Its pricing band is the arch's gradient, `#AE3D1A` to `#7C1F1A`,
with a white button in dark lava.

The studio pages (`/`, `/about/`, 404) stand apart from that ladder. Warm
charcoal paper `#2A2622`, on the walnut side of the mark. Ivory `#F1E8DA`
for names and headings, `#B5ACA0` for running text, 6.7:1 on the paper. No
surface steps and no grain. The studio pages add the mark's own woods,
chosen by the owner (direction 04, 2026-12-18): each opens on a panel that runs
from near-black walnut `#140C08` at the top through `#241710`, `#2E1D12`,
`#3E2717` and `#5A3C22` to `#B8925A` and maple `#DCC086` at the foot, and
the mark inside it is maple with walnut `#352116` edges.
The light stays in the bottom fifth so the headline (cream `#FFF7EA`) and
its line (`#D9C9B0`, 6:1 or better) always sit on dark wood. Maple is the
home page's one accent: the mark, the pillar numbers and the platform
lines. The covers carry the rest of the colour, so adding an app never
touches the theme. Tokens: `assets/studio.css`.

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

- **Space, not rules.** Sections, list rows and label/text rows are separated
  by space and quiet titles. No hairline between any of them: the owner finds
  them old and choppy. A wide table tints every other row with `--surface`
  instead, and a set of questions sits in one rounded panel. Lines stay only
  where they belong to something: a frame's edge, the rows inside a pricing
  card, the footer's top edge, Lector's chisel cut.
- **Bare numerals.** Process steps use large bare Cabinet Grotesk numerals in
  the accent color, and index rows use small mono numbers. Never numbers
  inside circles or chips.
- **No closing band.** Product pages end on the FAQ, then the other apps, then
  the footer. The closing CTA band each page used to have (centered headline,
  Download and Buy) was cut: it repeated the hero's buttons, and the nav pill
  keeps Buy in reach at every scroll position. Do not add one back. The home
  page ends on its contact row.
- **Ported ambients, not decoration.** WebGL backgrounds are lifted from React
  Bits onto plain WebGL (no React, no ogl): one fullscreen triangle and one
  fragment program, recoloured to the page's own palette, parked by an
  IntersectionObserver whenever the section is off screen or the tab is in the
  background. Viaduct runs SideRays in the hero; Lector runs LightRays.
  Neither follows the
  cursor. The hero is something you read past, so the field drifts on its
  own clock and ignores the pointer.
  A WebGL hero asks for its context with `failIfMajorPerformanceCaveat` and
  also gives up when the renderer is a software rasterizer (SwiftShader,
  llvmpipe), because headless Chrome, which Lighthouse runs in, still hands
  out SwiftShader, and a shader on the CPU stalls the page. Without a GPU the
  hero keeps its static look, as under reduced motion. Viaduct's SideRays
  and Lector's LightRays both do this. The rays
  render at 0.75 canvas pixels per CSS pixel because a soft gradient scales up
  cleanly.
- **Glass nav pill.** Every product page's nav is the same floating pill with the
  GlassSurface displacement map (`#nav-glass`), Chromium-gated behind
  `html.glassy`, plain `backdrop-filter: blur()` everywhere else. The product
  pages draw it as a 16px-cornered bar. The studio pages have no pill: their
  nav is the wordmark and two capitals links, the current page's on a soft
  ivory pill.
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
  Pro. Pro is the premium card: the only one on the
  teal band, with the white on-band button and 12px more height above and
  below from 721px up. It has no coloured glow under it; a coloured shadow on
  a dark page reads as generated. Free stays on the plain surface. Both cards
  list the same things in the same order, one line each, so the rows line up:
  conversions, whether extensions are kept, Web Store updates, iPhone and iPad
  installs. What Free leaves out is a crossed row in that slot ("Removed
  after 7 days", "No Web Store updates", "No iPhone or iPad"). Under the
  cards, one centred line in body text sends Firefox users to Lavaduct (the
  Firefox app, on its own page at `/lavaduct/`); it has no price or button,
  so it can't read as a third offer.
- **FAQ rows.** The guides end their content on a FAQ of `<details>` rows in
  one rounded `--surface` panel, each with a chevron that turns when it
  opens. The vertical padding sits on the `<summary>`, not on the
  `<details>`, so a tap anywhere in the row opens it. With the padding on
  `<details>`, only the 26px line of text took the tap.
- **Download on a phone.** None of the apps run on a phone, so on iOS, iPadOS
  and Android `assets/handoff.js` turns every Download button into "Send to
  Mac" ("Send to computer" for Lavaduct). It opens the share sheet with the
  product page's address, or copies it where there's no share sheet. Give a
  new Download button a `btn…` class and a `/releases/latest` link and it is
  picked up.
- **Questions on product pages.** The five product pages use
  `assets/faq.css` and `assets/faq.js` instead: a centred "Questions" over one
  rounded `--surface` panel of rows, 820px wide. The open row lifts onto
  `--elevated` and its round chevron button flips and fills with the page's
  accent. The last row is always "Still stuck?", answered with
  support@wodiom.com. Rows rise in a stagger when the panel scrolls in; an
  answer slides open and its paragraphs spring in after it.
- **Film grain.** `body::after` at roughly 3% opacity over the whole page, so
  large near-black areas do not band. Product pages only; the studio pages
  are flat.

## Banned (AI tells — do not reintroduce)

- Gradient-stroke "glow" borders on cards (`.glow-*` masks).
- Radial glow blobs / "crown" halos behind heroes.
- Glassmorphism frames as decoration. The nav pill is the only sanctioned
  backdrop-filter surface.
- Icon-in-rounded-tile bento grids; identical card grids.
- Progress bars with filled tracks as marketing viz.
- Traffic-light dots on fake windows/terminals.
- Floating/looping decorative animation. One exception, ambient lighting
  rather than a moving object: the ported WebGL hero fields.
- Em dashes in visible copy (titles/og tags exempt).
- Italic display type; serif display type.

## Layout

- Content column: `max-width:1252px` inside 14px of page padding (the studio
  pages), `680px` (the legal pages), or `max-w-6xl` (product pages, 24px side
  padding).
- Legal pages (privacy, terms, security, license) wear their product's
  tokens, not a neutral grey: the same canvas, Inter body, Cabinet Grotesk
  headings, accent links and grain as the product page. Viaduct's carry the
  product nav; Lector's still use a back link with Download and Buy pills. No
  `<hr>` before the footer; footer.js draws its own rule.
- Studio pages (`/`, `/about/`, 404): see "The studio pages" below.
- Section headers: left-aligned h2, no rule above.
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
  extension, one line under it says what it shows. A guide no recording
  shows (the iPhone and iPad guides) gets the still variant instead: the same
  steps beside a framed screenshot of Viaduct, sized like the recording and
  never pinned, with plain numerals; that page loads neither scroll-craft nor
  guide.js. After it, at most two 4/8 ledger rows, the FAQ (the price is one
  answer in it), and the other guides as a row of icon tiles (the extension's
  own icon, or Viaduct's for a general guide). Every extension guide also
  has an "On iPhone and iPad" row before its FAQ: the same short paragraph on
  each (with a license Viaduct installs it on the device and keeps it current),
  plus what its known limit or an `ios` note says differs there, and a link to
  the iPhone guide. It never says whether the extension was tried on a device.
  No facts strip, callout cards, icons in the head, category eyebrow, closing
  price band or link arrows. The "Updated" date sits at the foot beside the
  trademark note. Only the hub has neither recording nor still; it is a
  catalogue, with each extension's icon in its tables and a search field over
  them (`viaduct/assets/find.js`) that hides what doesn't match by name or
  category. A search with no match says Viaduct isn't limited to the list and
  links to it. A link inside a sentence is underlined, never told apart by
  colour alone.
- The other products' guides and comparisons (`/<app>/guides/`, `/<app>/vs/`)
  share one plain article page from `assets/guides/build.mjs` and
  `assets/guides/guides.css`, coloured by the product's own tokens set in its
  `:root`. Glass nav pill with the product mark, crumb, h1, one sentence, an
  eyebrow with "Guide" or "Comparison" and the Updated date, then the short
  answer up front, then sections of prose, steps, a framed screenshot or clip
  from the product's assets, and tables. Wide tables scroll inside their frame
  on phones, never the page. Then FAQ rows, one product card with its Download
  and Buy buttons, the related guides, and the footer. No scroll-craft.

### The studio pages

One stylesheet, `assets/studio.css`, and no script of their own on any of
them; footer.js draws the footer.

- **Home**. Open: no frames and no rules, sections
  separated by space. The owner found the ruled frames "old choppy and not
  modern" and picked comp 04 from side-by-side comps
  (`brand/wodiom/site-concept/modern/`) on 2026-12-18, after a day on 05,
  where the outline mark sat on the paper and the wood panel held the apps.
  - **Nav.** The wordmark on the left, Apps and About on the right as
    capitals, 44px tall targets.
  - **Hero panel.** The first screen is the wood panel (`.hero`, 22px
    corners, 10px from the window edges, at least the screen's height
    under the nav). Inside it, centred: the mark in maple with walnut edges
    (`.slat`, filled so folded legs hide each other), its axis dashed
    through it in maple, then the `<h1>` "Software that takes the friction
    out of your work." in weight 420 up to 76px, and one line about the
    studio. A 7px grid of ivory dots at 10% grows toward the light
    (`.hero::before`). Two lines of headline from 360px up. The mark is
    sized by the smaller of 300px, 56vw and 44svh, so a phone on its side
    still shows the headline. No ruler: one was tried along a panel edge,
    drawn in and then static, and the owner had it removed.
  - **Apps** (`#apps`). On the paper under the panel: a quiet capitals
    title, then a bento of frames (owner's pick on 2026-12-18: comp A in
    `brand/wodiom/site-concept/modern/apps/`, "with frames like More from
    Wodiom"). Each app is a `--surface` (`#332D28`) frame with 28px
    corners, its cover (`assets/<app>-cover.webp`) inset 10px with 20px
    corners, then the app's icon at 40px (the one footer.js uses), its name
    in sentence case at 24px, a maple platform line, and its sentence. The
    whole frame is the link. Viaduct and Lavaduct lead (`li.lead`, half the
    row), then Spyglass, Lector and Lampblack three across, then Viaduct CLI
    and Lavaduct CLI as leads; leads come in pairs and the rest in threes.
    Under 1000px two across, with the fifth card (Lampblack) taking the
    full row; one column under 640px.
  - **What we hold to.** A quiet capitals title, then the four pillars
    (Friction removed, Finished down to the details, Independent, Wherever
    you work) as a manifesto, one per row: a maple number, the pillar at up
    to 72px in weight 300, its sentence on the right. No proof rows, icons
    or boxes; the owner disliked the app proof rows and picked this from
    three takes on 2026-12-17 (`brand/wodiom/site-concept/modern/pillars/`,
    A). Below 1000px the sentence moves under the pillar, indented with it
    past the number.
  - **Footer.** The shared footer from `assets/footer.js` in studio mode
    (`data-studio="1"`): the Wodiom app icon (`assets/wodiom-appicon-160.png`),
    name and one
    line, then Apps (every
    app in `APPS`), Follow (the social accounts, from `data-links` with
    `data-title="Follow"`), and Wodiom (About and the support address), over
    the large wordmark. The owner asked for "the classic footer" in place of
    the contact row (2026-12-18). Its name is set in Switzer by
    `studio.css`, which also defines the `--body`, `--mute`, `--hair` and
    `--accent` (maple) it reads. A `<noscript>` row carries the same links.
- **About and 404** follow the home page (2026-12-18, owner: "update the
  other pages of wodiom"; the ruled drawing sheet they wore is gone): the
  same nav, then a shorter panel (`.hero.hero--page`) with a 170px mark
  that opens on load and the page's `<h1>`, then the shared footer.
  - **About**: "About Wodiom" in the panel, then rows of a quiet capitals
    label and its text, 260px and the rest, 80px apart, no rules
    (`.notes`): Studio, How we choose, What we hold to (the four pillars at
    length), Apps (each app, then Viaduct CLI and Lavaduct CLI) and
    Contact. Under 1000px the label sits above its text.
  - **404**: "Page not found", its sentence and a cream "Back to home" pill
    (`.back`) inside the panel.

The pillars speak for the studio, never for what the apps do: the studio
will ship apps that run on every OS, use other toolkits, sync to a cloud or
need an account (Lantern does all four). So no "one job", "on your
computer", "no accounts" or "native" claim as a pillar; a fact like that
belongs on the app's own page.

What stays off these pages: dimensions, part codes, tables, captions, a
second accent, a closing band. And nothing that goes stale with a release:
no app count, version, date or copyright year.

To add an app: one `<li>` in `.covers` in `index.html` (its cover, icon,
name, platforms, sentence and href; `class="lead"` if it joins a lead
pair), its row on About, and a
link in the `<noscript>` footer row of all three studio pages. Keep leads
in pairs and the rest in threes, or a row is left part empty. The footer's
Apps column comes from `APPS` in footer.js.

### More from Wodiom

Each product page ends with the other apps as covers, between the FAQ
and the footer, so a visitor on one app can find the rest.
`assets/footer.js` renders it when the script tag carries `data-more="1"`,
from its own `APPS` list minus the app named by `data-product`, under a
centred heading. Each app is a rounded `--surface` card holding its cover
(a 1200x630 webp in `assets/<app>-cover.webp`), its name at 24px and one
sentence; two across, one across under 760px. Cards rise in a cascade, and on
hover a card lifts 8px with a slight tilt while its cover zooms. Viaduct CLI
and Lavaduct CLI are in `APPS` and their pages carry the strip, like the app
pages. Legal pages and the extension guides do not carry it. A new app is
one entry in `APPS` plus its poster on the home page, and a link in each
product page's `<noscript>` footer.

### Footer

`assets/footer.js` draws it on the home page and every product, legal,
guide and docs page: the product's icon, name and one line (from
`PRODUCTS`), then link columns for the product, Legal and Wodiom (Studio and
support@wodiom.com), sorted from `data-links`. On the home page
`data-studio="1"` swaps the product for the studio and adds an Apps column
(see "The studio pages"). Each link fills its row: hover lights the row in the
accent, dims the column's other links and slides in an arrow. Under the
columns, "Wodiom" in Satoshi Bold runs the full width at 6% white and off the
bottom edge, with the icon's folding-rule mark standing in for the W; it
links home and builds letter by letter when it scrolls in.

## Motion

The studio pages move in CSS only, no script, and nothing loops. About and
404 share the panel's two load moves (the rule opens, the light lands);
the scroll-ins are the home page's.

- **The rule opens.** On load the mark unfolds like the folding rule it
  is: the inner legs swing out from the top pin (1.1s), the outer legs from
  their own pins a beat later (1.2s), then the dashed axis fades in. The
  headline and its line rise 14px with it.
- **The light lands on the panel.** The panel's wood is 160% of its
  height; it loads showing the dark top part and slides to the bottom part
  (1.8s), so the maple rises from the foot while the rule opens, and the
  dots fade in after it. Without the animation the wood is simply lit.
- **Posters and pillar rows come up as they scroll in**, tied to the scroll
  by `animation-timeline: view()` rather than a timer, with the second and
  third poster column a little behind the first. Browsers without scroll
  timelines show them in place.
- **Hover** on an app frame matches More from Wodiom: it lifts 8px with a
  .8° tilt (the other way on even cards), lightens to `--elevated`
  (`#3B342E`) and zooms its cover 5%; pressing scales it to .97.

Every animation starts from a folded or lower state and sits inside
`prefers-reduced-motion: no-preference`, so under reduced motion, or
without the animation, the page is simply there.

There is no shared motion runtime. `assets/motion.js` and its `data-mm-*`
attributes (GSAP, ScrollTrigger, SplitText and Lenis from a CDN) belonged to
the old root page and were removed with it; do not bring them back.

Lector, Viaduct, Spyglass and both CLI pages run their scroll acts on
the scroll-craft engine, copied into each page's `assets/scrollcraft.{css,js}`
and never edited; each page's own choreography is in its own
`assets/<page>.{css,js}`. The engine publishes each act's progress as `--sc-p`
and the pages drive their bespoke moves from that in CSS.

Viaduct CLI (`viaduct-cli/`) is one recorded run of the tool. Its hero's
action is one row: the install command is itself a pill button (`.copycmd`;
press it and it copies, its copy icon turns into a teal check and screen
readers hear "Copied"), with Start using beside it at the same 52px height.
It has its own class because `assets/cli/cli.js` wires every `.install`.
GitHub stays in the nav.
On phones the two stack at full width. The hero and
`viaduct dark-reader.zip --analyze` share one pinned stage (span 4.6): the
headline lifts away, the command types, the findings print, and the hero arch
is built from them. It starts as its two bottom courses on a timber centering
drawn in the same type (`.post` rows), sets one course per slice of findings,
holds still through the summary line, and at "Convertible: no blocking
issues." drops the crown in and lets the centering fall. Scrolling back takes
it apart. The heading follows the report in four lines that share one grid
cell: "See what breaks before you ship." while the command types, "It shows
you exactly where." from the first finding (the file paths light up), "And
how to fix it." 40% of the way through the findings (the fix text and the
`[auto-fixed]`/`[shimmed]` tags light up), and "Nothing blocks the build."
with the verdict (the Convertible line lights up). Without motion only the
first line shows. Behind it, a copy of the arch at 2.8 times the size, at 5%, masked
off before the copy, comes slowly forward. `viaduct-cli.js` picks the driver
from `(min-width: 1024px) and (min-height: 600px) and (hover: hover) and
(pointer: fine)`: the act's progress there, a clock started when the terminal
is in view everywhere else (the act's height collapses), and it switches if
the window crosses the line. Reduced motion shows the arch finished and the
report whole. Then four rows, each a real run that prints like a terminal
when it scrolls into view (`data-print`): the command types, then the output
appears line by line, a `…` line a beat slower. Waiting lines are invisible
but keep their space, so no terminal grows as it prints. The runs:
`--strict` exiting 1, `--temp-load`, the build beside
Dark Reader's popup in Safari, `--platforms ios`. Then the requirements: three
facts (macOS, Xcode and Node.js 18.11, your extension) beside a recorded
`viaduct --doctor` that prints the same way; the paired-device lines are
cut, since they name real devices. Upgrade steps from the old packages live in
the docs, not here. Then the house Questions panel (`assets/faq.{css,js}`),
written for developers porting their own extension. It covers how Viaduct
differs from Apple's packager, the MV3 service worker, debugging
(`--debug`, `--logs`), the edit loop, the CI contract (exit codes, `--json`,
`viaduct.config.json`), keeping the bundle id stable, signing, shipping and
limits, then "Is there an app instead of a command?" (Viaduct for Mac) and
"Can it convert for Firefox?" (Lavaduct CLI), and ends on "Still stuck?"
with GitHub issues and the support address. The nav has a FAQ link. Like the
other product pages, the page ends on the Questions panel and then the
footer, with no closing section. The
page loads `assets/cli/cli.css` for the shared pieces and overrides it in
`viaduct-cli/assets/viaduct-cli.css`; the docs are unchanged.

Lavaduct CLI (`lavaduct-cli/`) is a diff. Its hero (the same copy-pill and
Start using row as Viaduct CLI) sits over one pinned stage (span 4.6) holding
two real files side by side: Dark Reader's `manifest.json` from its Web Store
zip, and the one lavaduct staged from it, with `…` rows for keys that don't
change. Between them runs a duct, Lavaduct's mark as its spout. The hero lifts
off and the files rise into place; then five changes play from the act's
progress. Each one lights its key in Chrome's file, melts it (the characters
drop and go to ash), runs a lava stream down the duct (an SVG path drawn by
scroll, its head a bright drop, cooling to a dark seam that stays) and pours
the new key into Firefox's file character by character, molten, then ink.
Keys lavaduct adds come from the spout, keys it drops drain out the duct's
open end. The heading above follows the change on screen in seven lines that
share one grid cell ("Dark Reader's manifest, made for Firefox.", then one per
change, then "Convertible: no blocking issues."). Nothing moves between the
last change and the verdict; at the verdict Chrome's file goes dim and
Firefox's border lights. Scrolling back runs the streams back.
`lavaduct-cli.js` picks the driver from `(min-width: 1024px) and (min-height:
700px) and (hover: hover) and (pointer: fine)`, a clock started when the files
are in view everywhere else. Under 1024px there is one file, Firefox's, with
Chrome's removed lines in place (`.ln--del`, `.del-only`), so the phone sees a
unified diff melting and pouring. Reduced motion and no JavaScript show the
finished diff: removed keys struck, new keys underlined in lava. Then four
real runs behind tabs ("From the first report to CI."): `--analyze`, a default
build, `--install --headless`, `--strict` with `echo $?`. Picking a tab prints
its run again, the way the CLI pages' terminals print; on phones the tabs are a
sideways row of pills; without JavaScript the runs are stacked. Then the
requirements (Node.js 22.13, Firefox, your extension) beside a recorded
`lavaduct --doctor`, and the developer Questions panel, then the footer. The
page loads `assets/cli/cli.css` and overrides it in
`lavaduct-cli/assets/lavaduct-cli.css`.

Lector: clips scrubbed by the wheel, the pinned example drum, the keycap
pause. Its hero lamp is React Bits' LightRays ported to plain WebGL, and its
headline arrives in Japanese and scrambles into English letter by letter.
The Languages section shows the icon's tablet as a Rosetta stone
(`lector-slab.webp`): "Read any screen" in six scripts, each line cut in turn
in its reading direction when the stone comes into view, drawn as live text
through the page's `#engrave` SVG filter. `.rule-top` is the same chisel cut
between acts.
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
  same clips their guides scrub; `-small.mp4` on phones), muted, then wraps to
  the first. An extension whose main job fails in Safari doesn't go in it
  (Zotero Connector was taken out for that). Under it is
  a row of their icons: the one playing is lit, with a teal bar that fills as
  its recording runs, and pressing any icon jumps there. On phones and touch
  screens the icons keep a 44px tap size and the row scrolls sideways, kept
  centred on the one playing. Nothing loads until the frame is on screen; it
  pauses off screen and in a hidden tab, and with reduced motion or Save-Data
  it shows controls and never starts on its own. Each icon is a link to its
  guide in the markup; `viaduct.js` turns it into a button, and a click with
  a modifier key still opens the guide.
- **iPhone and iPad (`#iphone`):** after the reel, the compat two-column
  grid again: the copy (license, sent from the Mac, kept current and
  re-signed, pairing and Developer Mode) centred beside a framed still of
  Viaduct's "Install on iPhone or iPad" sheet, with a link to the iPhone and
  iPad guide. Under 960px the shot drops below the copy, capped at 460px.
- **Features:** a bento of four borderless `--surface` cells at 24px corners.
  Import from Chrome (four of six columns) shows the browsers' names in
  display type; the battery cell (two) counts the engines, 2 against 1 in
  teal; the last two halves each hold a card cut from Viaduct's own Settings.
  The three features with nothing to show sit under it as plain text columns.

Under reduced motion the hero rays are off, the flip still happens as a
crossfade (colour, band and word change with scroll; nothing travels), the
listing moves up in one step rather than sliding, and the install clip never
loads: its still is the last frame, with the popup open.

Spyglass: the page's own behaviour is in `spyglass/assets/spyglass.{css,js}`.

- **Background:** the brand's Quick Look glass, obsidian `#0F1413` grading up
  to `#1B2422` behind the lens, under the film grain. Brass `#B8945F` fills
  and `#EDC371` text accents, as in the media kit's BRAND.md.
- **The eyepiece (`#what`, pinned, the page's peak):** the headline sits
  beside the brass telescope from the cover art, with the Markdown preview in
  its eyepiece, and the telescope stays put for the whole act. Scrolling
  moves fourteen objects (thirteen formats, then Google Drive, which ends the
  act) into the eyepiece: each Finder icon queues to the right, slides in
  behind the brass lip and fades as it reaches the glass, and as it does its
  real preview fades in behind the glass over the previous one, settling from
  a 6% zoom. The glass is an ellipse turned to the barrel's angle (44.17°);
  the previews sit in `.gx-level`, a square turned back level inside it, and
  the telescope (`spyglass/assets/spyglass-scope.webp`, the media kit's
  telescope with its glass cut out) sits over both. Don't swap the eyepiece
  for a bare circular lens: a brass-ringed circle was the previous design and
  read as cheap ("it goes back to the circles, they still look bad"). Each
  `<figure>` says where the glass looks (`data-focus`, fractions of width and
  height) and how much it magnifies (`data-zoom`, preview height over the
  lens diameter the previews are sized for, default 1.3). Pick the focus
  where the glass is full of content: the list previews (Archives, Packages,
  Folders) keep everything in their top-left corner, so they sit at `0 0`
  with zoom 1.6, and the Drive card uses zoom 1 so its whole title fits.
  Markdown sits at `0.3 0.56` so the hero opens on the README's Formats
  table rather than a cut-off heading. The label beside the telescope
  follows one schema: name, extensions, one fact, and both it and the
  headline stay at 23rem or less so the barrel never runs under them. An
  index of the fourteen names under the nav jumps to each object. The first
  frame is the headline and the telescope alone: the index, the queue and
  the depth plane fade in over the first scroll. The scroll moves the act
  linearly from the first pixel to the last: objects settle through fade
  timing (each label holds while its object is nearest the glass and swaps
  halfway to the next), never by slowing the scroll down. Two earlier
  versions eased the scroll to a stop or near-stop at every object and sped
  up between them, which felt like the page sticking and then jumping.
  Blurred Finder icons behind the telescope move at 0.22x the queue's speed
  for depth, masked off the text column. Their blur is baked into the
  sprites, never a CSS `filter`: blurring moving layers at runtime made
  Chrome drop about 40% of frames while scrolling. A near plane of large
  blurred icons along the top edge was removed: it read as smudges. Anything
  that moves on this page animates only `transform` and `opacity`.

  Keep everything in the glass moving at about scroll speed or slower. The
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
label, full preview per object, under the telescope with the Markdown preview
in its eyepiece, sized as one piece from fractions of the sprite) with the
Drive act as the three windows stacked with their captions.

Upright, the headline and then each label take a band under the nav, and
`spyglass.js` sizes the telescope to the room left below it (`--tt`, `--r`,
`--ic` for the icon size), its eyepiece in from the left edge so the brass
isn't cut, and the icons queue in from the right edge. The far plane is
masked off the text band, and the index is hidden. A phone's lens is about
half the desktop one, so non-card previews are drawn up to 1.6x closer
(scaled to 240px over the lens radius) to keep their text readable; a
tablet's needs no boost. In the Drive act the heading gives way to the
captions in that same band (`data-tall-cue`, span 3.2) and the windows share
one frame below it, centred in the remaining height.

At 640px and below, full screenshots would shrink past reading size, so they
crop. In the static catalogue the hero telescope is hidden and the formats become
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

Lavaduct: the page's own behaviour is in `lavaduct/assets/lavaduct.{css,js}`.

- **Hero (`#top`, pinned scrub, span 3.4):** a lava field behind the headline
  (cellular noise with glowing seams, plain WebGL in `lavaduct.js`, drifting
  on its own clock; `lavaduct-field.webp` is a still of it for reduced motion
  and software renderers). Lavaduct's window rises from the foot of the
  screen over the headline, then converts Google Translate from a pasted
  store link, scrubbed by the wheel, while three numbered steps light beside
  it. The clip holds its first frame 2.66s and its last 1.05s, which puts the
  paste at p 0.30, Convert & Install at 0.43 and "Installed in Firefox" at
  0.82; the steps' `--a`/`--b` are keyed to those. Upright phones stack the
  window under the nav with one step at a time under it. The head script adds
  `html.hero-live` unless motion is reduced; without it the hero is a plain
  stack (headline, steps beside the finished window) and isn't an act.
- **The restart (`#how`, pinned, span 4, the peak):** one line at a time in
  the same place over Lavaduct's own Recently converted list, cut into three
  row planes with a basalt copy under each. Firefox quits at p 0.16 to 0.30
  (page and rows cool), stays closed to 0.40, then each row relights 0.07
  apart from 0.44 while the heat returns (to 0.68); the note arrives at
  0.72. The hero's field sits under the stage, masked off the middle, and
  goes out with the heat. Phones on their side lay the act out in two
  columns, the line and the note beside the list.
- **The button (`#store`):** the real store page in one frame. As the frame
  crosses the screen (`--sp` from `lavaduct.js`) the button goes through its
  real states, set as `data-state`: Add to Firefox, the progress card it turns
  into in place (its bar fills with the scroll), Remove from Firefox. The three
  lines under the frame light with the state; phones show one at a time.
  Without the script the page shows Add to Firefox and all three lines.
- **Compatibility (`#changes`):** a wiring diagram, its rows split by space: the
  Chrome piece, a wire that draws in as its row arrives, the Firefox piece in
  lava, one line on why. The why drops under its pair at 1000px; under 560px
  the wire turns a corner from the Chrome piece into the Firefox one.
- **Your Firefox (`#firefox`):** the Settings window large, a lava dot on the
  edge of each control a fact is about, and a leader line to the fact, drawn
  by `lavaduct.js` from layout offsets. Under 900px the facts stack under the
  window without dots or lines.
- **Pricing:** Free and the Firefox band card, centred under a centred head.
- Those sections and the FAQ enter with `data-sc-in`.

Lampblack: the page's own behaviour is in `lampblack/assets/lampblack.{css,js}`.

- **The Dock (`#top`, pinned, span 3.8, the peak):** the page's only pin.
  `lampblack.js` turns scroll progress into the pointer's place along a Dock
  of real icon renders and draws macOS's magnification around it: each tile
  scales from its foot on a cosine bell, slides sideways by the room its
  neighbours took, and the shelf stretches to hold them. Transforms only. The
  pointer crosses twice. Every tile holds its light icon and its dark one. On
  the way out (the Dark style coming on) each tile that isn't `tile--bright`
  gets `is-dark` as the crest reaches it; on the way back, which gets more
  scroll, the bright ones do, and that pass is Lampblack. The headline changes
  when the last tile has turned. `--tile` and `--crest` on `.hero` set the
  sizes; the Dock has to fit the viewport at full swell, so check a narrow
  window after changing either.
- **The icon that comes apart (`#apart`, scroll-linked, no pin):** four images
  of Google Drive's icon: the tile with its logo painted out, the logo,
  macOS's dark plate and the finished dark icon. As the figure rises to
  mid-screen the rig tips back, the logo lifts, the white tile slides away,
  the plate rises under the logo and the rig turns to face the reader. With
  reduced motion it is one still.
- The app window, the three icon sequences under it (`.keep`) and the price
  card enter with `data-sc-in`; the FAQ has no entrance.
- `scroll-padding-top` is 0 on this page: every section opens with at least
  80px of its own padding, and landing `#how` 86px low left the Dock showing
  behind the nav.

Videos pause off-screen and gain controls (no autoplay/loop) under reduced
motion. Hover stays 1–2px lifts; no other decorative loops beyond the WebGL
hero fields.

## App facts (source of truth: Google Drive media kits)

**Spyglass** — Better Quick Look for your Mac, including Google Drive. Press
Space on Markdown, code, JSON, notebooks, diffs, SQLite, TSV and JSON Lines,
archives, packages, apps, binaries, folders, torrents or Google Drive files and
see what's inside. CSV and `.txt` stay with Apple's preview. Paid only, with
no trial: Spyglass Pro is $9 once; Spyglass Drive is $4/month and
adds rendered Google Drive previews and thumbnails. Without a key the app
shows no previews, and 1.0 buyers get Spyglass Drive for life.
macOS 14+.

**Viaduct** — Run Chrome extensions in Safari. Drop in a `.zip`, `.crx`, or
unpacked folder, or click Add to Safari on the Chrome Web Store; Viaduct
converts, signs, and installs it into Safari. Free for 2 conversions, which
Viaduct removes after 7 days; then Viaduct Pro, $19 once (unlimited, keeps
extensions installed, opt-in weekly Web Store updates, iPhone and iPad
installs). macOS 13+.

**Lavaduct** — Run Chrome extensions in Firefox, and keep them after Firefox
quits, release Firefox included. Paste a Chrome Web Store link anywhere in
the window or choose a `.crx`, `.zip` or folder, then Convert & Install. Or
turn on the Add to Firefox button (Settings › Extensions, free; the Mac's
first-run setup offers it too): it goes on every Chrome Web Store page in
Firefox, shows progress in place and becomes Remove from Firefox once added;
each install counts as a conversion. It may not reach Lavaduct from the Snap
or Flatpak Firefox. Converted extensions show their own icons. An agent that
starts at login loads the kept add-ons a second or two after any Firefox
start. Free for 2 conversions, removed after 7 days; Lavaduct Pro $19
one-time, unlimited, weekly Web Store updates, 3
computers. Windows 10+ and Linux (AppImage, .deb) run the Tauri app; the Mac
app (macOS 13+, universal) is native SwiftUI with Sparkle updates, a
first-run setup and a Full Disk Access request (macOS keeps Firefox's
profiles from apps without it; the agent is a login item covered by the same
grant). No media kit yet: facts come from the app repo (Wodiom/Lavaduct-app,
Mac app in `macos/` on `native-mac`).

**Lector** — Copy or translate any text on your Mac's screen. ⌘⇧2 copies the
text under a crosshair; ⌘⇧1 paints the translation over the original, in
place. Reads Latin, CJK, Cyrillic plus Hebrew, Arabic, the Indic scripts and
more (Apple Vision + bundled Tesseract); translates on the Mac (Apple
Translation + offline Opus-MT packs). Free: 100 grabs and 10 translations a
month. Text $9 one-time (unlimited grabs, 30 translations/month). Translate
$15 one-time (unlimited, plus live translation in beta). Upgrade $6. macOS 15+.

**Lampblack** — Dark icons for the apps macOS leaves bright in the Dark icon
style. It lifts the logo off the app's icon and sets it on the plate macOS
draws under every dark icon; a white logo takes the colour of the tile it
came from. The Ready list shows each app's icon beside the one it would get,
and nothing changes until Apply. The icon is a Finder custom icon, so the app
itself isn't edited; it shows only in the Dark style, is put back after an app
update, and can be reverted for one app or all. New apps can get one as they
are installed. Made on the Mac, no AI and no network. $9 one-time, 3 Macs, no
trial: the app asks for the key before it changes an icon. Needs Full Disk
Access. macOS 26+. No media kit yet: facts come from the app repo
(Wodiom/Lampblack), and its `website/` folder holds the page's brief and the
scripts that make its images.

## Assets

- `<app>/assets/<app>-appicon-dark-160.webp` and
  `viaduct/assets/viaduct-icon-dark-160.webp` — each icon at 160px, 3 to 4 KB,
  for every place it is drawn at 40 to 64px (home page, footer, guides). From
  the PNG below: `cwebp -q 90 -alpha_q 100 -resize 160 160`. The PNGs stay
  the favicons, touch icons and manifest icons.
- `viaduct/assets/viaduct-weekly-updates-dark.webp` and
  `viaduct-move-mac-dark.webp` — two cards cut from the media kit's
  `screenshots/viaduct-settings-devices.png` (972px wide, `cwebp -q 90`).
- `spyglass/assets/spyglass-appicon-dark-320.png` — Spyglass icon.
- `viaduct/assets/viaduct-icon-dark.png` — Viaduct icon (256px, web).
- `lector/assets/lector-appicon-dark-320.png` — Lector icon (favicon, touch
  icon, manifest), the Dark rendition of the app's `AppIcon.icon`;
  `lector/assets/lector-mark.png` is the tablet alone, for the nav pill;
  `lector/assets/lector-slab.webp` is the tablet with its carvings filled in.
- `lavaduct/assets/lavaduct-appicon-dark-320.png` — Lavaduct icon: the Dark
  rendition (charcoal tile) of the app's `AppIcon.icon`, exported at 1024 with
  Icon Composer's `ictool --rendition Dark` and scaled to 320. The Default
  rendition (maroon tile) and the media kit's `lavaduct-appicon-1200.png` are
  the light one; wherever the icon shows with its tile, use the Dark one.
  `lavaduct-mark.png` is the arch alone (the `AppIcon.icon` glyph), for the
  nav pill.
- Lavaduct's captures are its own interface. The hero clip, its poster and
  end frames, the restart rows and the Settings shots come from the native Mac
  app's Debug build, driven by a local variant of its `LAVADUCT_UI_TOUR`
  screenshot tour (dark appearance, a licensed state, Dark Reader and uBlock
  Origin Lite already converted, Google Translate 2.0.18 pasted as a store link,
  every add-on with its real store icon; `capture/` has the recorder):
  `lavaduct-convert.mp4` (1080×1360, 20 fps, `-g 10 -crf 24`, scrub encode) and
  `-m.mp4` (540×680, `-g 8 -crf 26`) are the window below its title bar,
  recorded with ScreenCaptureKit and retimed by frame time so the paste lands
  at 0.30, Convert & Install at 0.43 and Installed in Firefox at 0.82 of the
  13.15 s clip; `-poster` and `-end` are its first and last frames at 2x.
  `lavaduct-row-{1,2,3}.webp` (880×92, and `-cold`, the same rows in grey on
  the window's `#1A1A1C`) are the Recently converted rows from the end frame;
  `lavaduct-settings.webp` (1440×1400) is Settings › Extensions with the Add
  to Firefox button on, Firefox 160.0.1 and the work profile, and `-m` its
  right 1152px. `lavaduct-og.jpg` and `assets/lavaduct-cover.webp` are the
  1200×630 cut of the media kit's poster (`lavaduct-og-opening`): the
  headline "Chrome extensions, in Firefox." inside the opening of the arch.
- `lavaduct-store.webp` (2560×712) is Dark Reader's real store page in
  Firefox with Lavaduct's button, from a throwaway profile, stitched from two
  native-resolution halves of the window; `-m` (1220×500) is its right end for
  phones. `lavaduct-store-card.webp` (848×166, rounded alpha) is the card the
  button became during a real install of the same page, cut from a frame of
  that run. The card ships with its bar cleared; the page draws the bar.
  `lavaduct-store-remove.webp` (410×120) is the Remove from Firefox button
  on the same page, from the same throwaway profile once Dark Reader was
  added, cut to lay over the Add button (the overlay boxes are in
  `lavaduct.css`, in the capture's pixels). `lavaduct-step-add.webp` and `lavaduct-step-progress.webp`
  (1040×320) are the Add to Firefox button and its progress card, kept for
  the Lavaduct guides.
- `lampblack/assets/lampblack-appicon-dark-320.png` — Lampblack icon, the
  Dark rendition of the app's `AppIcon.icon`, edge to edge like the other app
  icons (the Dock renders carry a 10% margin, so it isn't one of those);
  `lampblack-mark.png` is the lamp and its
  smoke alone (the logo layer the app's own generator lifts), for the nav
  pill.
- Every Lampblack image is a render or a capture, written by
  `website/tools/assets.py` in the app repo from `lampblack-cli layers`
  output; nothing is drawn. `lampblack/assets/dock/<slug>-before.webp` and
  `<slug>.webp` (224px) are each Dock app before and after the wave: for a
  bright app, what macOS shows at Dock size (256px) and Lampblack's icon; for
  the rest, the light icon and the dark one macOS draws. `how/*.webp` (720px)
  are Google Drive's icon in pieces. `lampblack-window.webp` (1760×841) is the
  app's Ready list captured from a focused 880×420pt window, and `-m`
  (1280×840) the same list at 640pt with the sidebar hidden, for phones.
  `lampblack-og.jpg` and `assets/lampblack-cover.webp` are one 1200×630 card
  (`website/tools/og.sh` there). `lampblack/assets/dock-holdouts.webp`
  (1200×630) is the card before that one, the figure of the guide on icons
  that stay bright: a dark Dock with Proton VPN and Canva still light.
- No Apple app icons (Finder, Notes, Calendar, Music, Photos, Safari and the
  rest) in any Lampblack image: Apple's trademark rules don't allow them in
  promotion. The Dock is all third-party apps; ChatGPT, Google Docs, Figma,
  Microsoft Word and Telegram took the places of Apple's.
- Only show an app as staying bright after a stub of it, rendered at Dock
  size, comes out light and `lampblack-cli scan` lists it under "Needs a dark
  icon". macOS darkens many icons by itself (Slack, Visual Studio Code), some
  of them only below 1024px. The tiles are named `-before`, not after the
  icon style, so the dark-only check in this repo's notes stays quiet.
- `assets/spyglass-cover.webp`, `assets/viaduct-cover.webp`,
  `assets/lavaduct-cover.webp`, `assets/lector-cover.webp` and
  `assets/lampblack-cover.webp` (1200×630) are the covers in the "More from Wodiom" strip, encoded from the media-kit social cards
  with `cwebp -q 86` (Lampblack's from its own card page). A new app needs one at the same size.
  `assets/viaduct-cli-cover.webp` is the same encode of the CLI's social card,
  `viaduct-cli/assets/viaduct-cli-og.jpg` (the "Monolith" card from the Figma
  draft "Viaduct CLI poster"); the CLI has no media kit.
  `assets/lavaduct-cli-cover.webp` is the same encode of
  `lavaduct-cli/assets/lavaduct-cli-og.jpg`, the owner's light card, so it is
  the one light cover on the site. The card's 40px icon at (64, 56) was
  swapped for the Dark rendition after export; the Figma draft still has the
  Default one.
- **The mark** is a folding rule opened into a W: four slotted sections on
  three pins, with a square cap cut off each free end. The brand files (kept
  outside this repo) are a trace of a bitmap. What ships here is the same W
  constructed from its measurements, so its lines are clean at any size.
  - On the home page it is inline SVG, maple with walnut edges, one `<path>` per contour,
    grouped by leg: `.il`/`.ir` turn on the top pin, `.ol`/`.or` on the pin
    at the foot of their inner leg, which is what lets it unfold.
  - The name in the studio nav is inline SVG too: W O D I O M built from the
    same sections, with a square O. It ships as paths, so there is no font to
    load.
  - `assets/favicon.png` (512×512) is the Wodiom app icon (ivory folding
    rule on a gray `#2D2B25` tile, rounded, transparent corners), resized
    from the 1024px master `Icon-iOS-Default-1024@1x.png`. For
    `<link rel="icon">` and the manifest. `assets/apple-touch-icon.png`
    (180×180) is the same icon flattened onto its gray, since iOS fills
    transparency with black before applying its own mask. The app icon is
    used only where the mark sits on a tile; where the W stands alone (the
    home page drawing, the wordmarks, the social card) it stays a drawing.
    The icon links carry `?v=N`.
- `assets/wodiom-appicon-160.png` is the footer icon on the studio pages:
  the same app icon at 160px, drawn at 40px.
- `assets/og-home.jpg` (1200×630) is the studio pages' social card, in the
  home page's look: the wood panel with its dots, the mark open in the app
  icon's ivory `#F1E8DA` with walnut edges, and the headline in cream
  (2026-12-19, `?v=6`). It is rendered from `assets/studio.css` itself, so
  the wood matches the home page panel exactly. It names no apps, so a new
  app does not mean a new card.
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
  - `spyglass/assets/files/soft/<name>-{far,deep}.webp` are those icons
    pre-blurred for the depth plane, padded so the halo isn't clipped (the
    icon fills the middle 1/1.4 of a sprite, and `spyglass.js` sizes them to
    match). Gaussian sigma is 6.5% (far) and 11% (deep) of the icon size.
  - `spyglass/assets/spyglass-scope.webp` (2400×2392, alpha) is the media
    kit's `logos/spyglass-telescope-4096.png` with the eyepiece glass cut out
    (a fitted ellipse, enlarged 2% and feathered), encoded with
    `cwebp -q 84 -alpha_q 100 -m 6 -sharp_yuv`. The glass is centred at
    0.8073, 0.2011 of the sprite with semi-axes 0.1802 and 0.1256 of its
    width; `spyglass.js` and `spyglass.css` carry those numbers.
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
  - `viaduct/assets/viaduct-device-install-dark.webp` (1120×1520) and
    `viaduct-settings-devices-dark.webp` (1360×1898): 2x captures of Viaduct's
    "Install on iPhone or iPad" sheet and of Settings → Extensions with the
    "Install every extension on" device list. The product page's `#iphone`
    section and the stills on the iPhone and iPad topic guides.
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
  - `viaduct/assets/install/<slug>-small.mp4`: the whole frame at 960×540 for
    the product page's reel on phones, made from the desktop cut
    (`-vf scale=960:540:flags=lanczos,fps=24 -crf 30 -g 240`). The `-phone`
    cut crops the extension's name away, so the reel can't use it.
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
- Viaduct CLI's runs were recorded with viaduct 3.2.0 in an empty folder
  holding `dark-reader.zip` (Dark Reader's Web Store package): `--analyze`,
  `--analyze --strict` with `echo $?`, `--temp-load`, a default build,
  `--platforms ios --no-build` and `--doctor`. Lines
  between the ones shown
  are cut to a `…` line, never rewritten. Re-record them when the output's
  wording changes.
- Lavaduct CLI's runs were recorded with lavaduct 0.1.7 in a folder holding
  `dark-reader.zip` and a `lavaduct.config.json` of
  `{"addon-id": "dark-reader@example.com"}` (the default ID carries a salt
  from the machine that ran it): `--analyze`, `--analyze --strict` with
  `echo $?`, a default build, `--install --headless --profile ./ci-profile`
  and `--doctor`, whose profile and file lines are cut because they name the
  machine's folders. The stage's two manifests are Dark Reader's
  `manifest.json` from the zip and `staged_extension/manifest.json` from the
  build, trimmed to the keys that change and their neighbours.
- Each CLI page's terminal holds real output of `--analyze` on Dark Reader's
  Web Store package: `viaduct dark-reader.zip --analyze`, and `lavaduct
  dark-reader.zip --addon-id dark-reader@example.com --analyze` (the default
  ID carries a salt from the machine that ran it). Re-capture it when the
  analyzer's wording changes.

## Build

Static, zero build step, except `viaduct/extensions/build.js` which generates
the extension guides, the general guide (`chrome-extensions-in-safari/`),
the hub (one compatibility table per category, then the topic guides), the 10
topic guides in `viaduct/guides/` and the sitemap: `node build.js` after
editing it. The topic guides use the extension guides' page, with their own
body, a "Viaduct / <guide>" breadcrumb and no hub crumb. Four of them are
about iPhone and iPad, one of those a comparison with Orion
(`viaduct-vs-orion-iphone/`), kept beside the Apple packager comparison.
Each guide prints an "Updated" date at its foot, and uses the same date as its
JSON-LD `dateModified` and its sitemap `lastmod`: the date of the last commit
that touched the guide's file. A changed guide shows its new date only after
it is committed and build.js runs again.

`assets/guides/build.mjs` writes the guides, comparisons and hubs for Lector,
Spyglass, Lampblack, Lavaduct and both CLIs from `assets/guides/data/<app>.mjs`,
plus `assets/guides/urls.json`, which `viaduct/extensions/build.js` reads into
the sitemap. Run it, then build.js, after editing a data file.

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
