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
  Lector keeps its own Cabinet Grotesk 700/800 in `lector/assets/fonts/`, with
  `noto-sans-jp-900-wall.woff2` beside them: the 75 glyphs of Noto Sans JP
  Black that its hero and drum are set in, cut from Google Fonts with
  `&text=`. New Japanese on that page needs a new cut.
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
lit rather than stuck on: Viaduct `#0B0F0E` (green-black) under the icon's
slate teal, `#8DB5B1` for words and marks and `#5E8F8B` under a button's
label (the pair the app has used since 3 December; the brighter `#2DD4BF`
it replaced stays on the CLI's pages, which should look like their own
thing), Spyglass `#0F1413` (the green-black of its Quick Look glass) under
brass `#B8945F` with `#EDC371` for brass text, Lector
`#0C0808` (maroon-black) under lectern red `#C0544F`, with `#E58A82` for red
text (the accent itself is 4.4:1 on the canvas) and vellum `#F8EAD2` ink. Its
hero panel and its Translate card are the poster's plum, `#451D2A` to
`#1D080F`, with the frame's rose `#D98C97`.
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
charcoal paper `#2A2622`. Ivory `#F1E8DA` for the mark, names and headings, `#B5ACA0` for running text, 6.7:1 on the paper. No
surface steps and no grain. The studio pages add a panel of dark wood,
chosen by the owner (direction 04, 2026-12-18): each opens on a panel that runs
from near-black walnut `#140C08` at the top through `#241710`, `#2E1D12`,
`#3E2717` and `#5A3C22` to `#B8925A` and maple `#DCC086` at the foot, and
the mark on it is flat ivory.
The light stays in the bottom fifth so the headline (cream `#FFF7EA`) and
its line (`#D9C9B0`, 6:1 or better) always sit on dark wood. Maple is the
home page's one accent: the pillar numbers and the platform lines. The covers carry the rest of the colour, so adding an app never
touches the theme. Tokens: `assets/studio.css`.

**Committed color, not timid accents.** Viaduct's brand surfaces are drenched
in the icon's teal: the jigsaw piece (lit `#6BA59D` in its corner, `#41736B`
where the words start, `#2A504B` at its far end; any lighter under the words and
the small line falls under 4.5:1), the band that floods the demonstration the moment the
button turns (`--band-top` `#41756E` to `--band-bot` `#274D48`), and the Pro
card. The rest of the page stays on the green-black canvas. On teal, the
headline and the button that sells are cream `#F4F1E8`, Download is
`.btn-ghost` on the hero's graphite piece (near-black green, `.btn-dark`, on
the guides' teal), and body text is `#E4EFEB`.

One accent per page. Dark is the only mode the site has: tokens are declared
once in `:root` with `color-scheme:dark`, there is no light palette to override
and no `.dark` class to gate it. Anything that adapts to the reader's colour
scheme is a bug.

## Signature moves

- **Space, not rules.** Sections, list rows and label/text rows are separated
  by space and quiet titles. No hairline between any of them: the owner finds
  them old and choppy. A wide table tints every other row with `--surface`
  instead, and a set of questions sits in one rounded panel. Lines stay only
  where they belong to something: a frame's edge, the footer's top edge.
- **The poster, live.** A product page opens on the poster that stands for the
  app on the home page, in More from Wodiom and in share cards, and it moves:
  Spyglass's telescope, Lampblack's Dock, Viaduct's jigsaw piece, Lector's wall
  of Japanese. The headline is the poster's line. Never a headline over a
  generic field of light; Viaduct and Lector both had one and looked alike.
  On Viaduct and Lector the poster is a panel like the studio pages' (10px in
  from the window, 22px corners), laid out in `--u`, one unit of a 1440px
  layout, so type, art and gaps scale together and the composition holds at
  any size.
- **Posters open into their pages.** Following a cover (home page or More from
  Wodiom) grows it into that page's first panel, and going back shrinks the
  panel into the cover. `assets/open.js`, loaded in the `<head>` of the home
  and product pages without `defer`, names the two boxes; the browser's
  cross-document view transition does the rest. The panel is the element with
  `data-poster` (on a page whose hero is pinned, its stage). Browsers without
  the feature and reduced motion get an ordinary page load. Playwright's WebKit
  draws the arriving page blank during the move; Safari itself doesn't, so
  check it in the iOS Simulator.
- **The nav keeps its buttons.** Download and Buy stay in the bar the whole
  way down, on the hero's screen too. Hiding them there was tried in December
  2026 and the owner didn't like them disappearing.
- **Never scroll through a list.** No pinned act that swaps one item for the
  next as the reader scrolls: Spyglass's fourteen file types ran that way and
  the owner called it endless scrolling. Show all of them at once and open one
  on a press; if something should move by itself, it does so in place while
  the reader scrolls past.
- **Bare numerals.** Process steps use large bare Cabinet Grotesk numerals in
  the accent color, and index rows use small mono numbers. Never numbers
  inside circles or chips.
- **No closing band.** Product pages end on the FAQ, then the other apps, then
  the footer. The closing CTA band each page used to have (centered headline,
  Download and Buy) was cut: it repeated the hero's buttons, and the nav pill
  keeps Buy in reach at every scroll position. Do not add one back. The home
  page ends on its contact row.
- **Ported ambients, not decoration.** The one WebGL background left is
  Lavaduct's lava field: one fullscreen triangle and one fragment program,
  parked by an IntersectionObserver whenever the section is off screen or the
  tab is in the background. It drifts on its own clock and ignores the
  pointer, because the hero is something you read past. It asks for its
  context with `failIfMajorPerformanceCaveat` and also gives up when the
  renderer is a software rasterizer (SwiftShader, llvmpipe), because headless
  Chrome, which Lighthouse runs in, still hands out SwiftShader, and a shader
  on the CPU stalls the page. Without a GPU it keeps its still, as under
  reduced motion.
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
  the nav, `.btn-lg` 16px in the hero, `.btn-block` full width in pricing).
  The nav pill ends with a small ghost Download and a small accent Buy
  (Download hides under 720px); the hero pairs the same two at large size,
  and its Buy says the price ("Buy for $19", "Buy from $9", "Get Pro for
  $9"). Its Download says "Download free" where the app has a free plan
  (Viaduct, Lavaduct, Lector). Spyglass and Lampblack are paid with no trial,
  so theirs says "Download". The two stay on one row from 360px up; check that
  after changing either label. On a coloured panel the accent would sink, so there the pair is the
  page's ink: cream on teal (`.btn-cream`), vellum on plum (`.btn-vellum`).
  Lampblack's hero has no buttons, on the owner's word.
  On Viaduct both Buy links go to `/viaduct/#pricing`: two cards, Free and
  Pro. Pro is the premium card: the only one on the
  teal band, with the cream button and 12px more height above and
  below from 721px up. It has no coloured glow under it; a coloured shadow on
  a dark page reads as generated. Free stays on the plain surface. Both cards
  list the same things in the same order, one line each, so the rows line up:
  conversions, whether extensions are kept, Web Store updates, iPhone and iPad
  installs. What Free leaves out is a crossed row in that slot ("Removed
  after 7 days", "No Web Store updates", "No iPhone or iPad"). Firefox users
  are sent to Lavaduct from the questions, not from under the cards.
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
- Italic display type; serif display type. A quotation from someone else is
  the one exception (see Press under the Viaduct page).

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
- Section headers: left-aligned h2, no rule above. A product page has two or
  three left edges at most: the hero's, the framed demonstration's and the
  column's. `--page` on `:root` is that column's width; footer.js reads it, so
  More from Wodiom and the footer start on the same edge.
- Viaduct's guides (extension guides, topic guides, the general guide, the
  hub) share one page built by `viaduct/extensions/build.js` on the product
  page's system. It opens on the product page's panel, cut for a guide
  (`pageTop`): the jigsaw piece carries the crumb, a large h1, one sentence and
  the two buttons, the extension's own icon sits in the notch (Viaduct's on a
  general guide), and the first frame of the page's recording lies behind. The
  piece runs off the panel's foot, so the panel is as tall as its words.
  Phones get a tall cut of it (`.top__piece--tall`, in units of a 390px
  screen) with the notch above the headline, so the icon never meets the
  words. On the hub the search field takes the buttons' place. These pages are where people
  arrive from a search, so the next step is on the first screen.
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
  No facts strip, callout cards, category eyebrow, closing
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
    under the nav). Inside it, centred: the mark in flat ivory (`.mark`),
    then the `<h1>` "Software that takes the friction
    out of your work." in weight 420 up to 76px, and one line about the
    studio. A 7px grid of ivory dots at 10% grows toward the light
    (`.hero::before`). Two lines of headline from 360px up. The mark is
    sized by the smaller of 252px, 50vw and 37svh, so a phone on its side
    still shows the headline. No ruler: one was tried along a panel edge,
    drawn in and then static, and the owner had it removed.
  - **Apps** (`#apps`). On the paper under the panel: a quiet capitals
    title, then a bento of frames (owner's pick on 2026-12-18: comp A in
    `brand/wodiom/site-concept/modern/apps/`, "with frames like More from
    Wodiom"). Each app is a `--surface` (`#332D28`) frame with 28px
    corners, its cover (`assets/<app>-cover.webp`) inset 10px with 20px
    corners, then the app's icon at 40px (the one footer.js uses), its
    name in sentence case at 24px, a maple platform line, and its sentence. The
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

- The video pages (`/<app>/videos/<slug>/`) come from the `videos` list in
  `assets/guides/data/<app>.mjs`, on the guides' page with
  `assets/guides/watch.css`. Google indexes a video only on a page whose main
  content is that one video, so each is one plain `<video controls>` with a
  real `src` at the top, then the h1 and two short paragraphs. Don't add a
  second video, an FAQ, a product card or More from Wodiom, and don't put the
  scroll engine on it. Each video gets one page; two cuts of the same
  recording share it. Name, thumbnail and file are the same in the player,
  the VideoObject and the sitemap.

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
product page's `<noscript>` footer. Every app gets the full-size
card: a row of small ones was tried in December 2026 and the owner didn't
like it.

### Footer

`assets/footer.js` draws it on the home page and every product, legal,
guide and docs page: the product's icon, name and one line (from
`PRODUCTS`), then link columns for the product, Legal and Wodiom (Studio and
support@wodiom.com), sorted from `data-links`. On the home page
`data-studio="1"` swaps the product for the studio and adds an Apps column
(see "The studio pages"). Each link fills its row: hover lights the row in the
accent, dims the column's other links and slides in an arrow. Under the
columns, "Wodiom" in Satoshi Bold runs the full width at 6% white and off the
bottom edge; it links home and builds letter by letter when it scrolls in.
The mark is a symbol, not a letter, so it never stands in for the W.

## Motion

The studio pages move in CSS only, no script, and nothing loops. About and
404 share the light landing on the panel; the drawing and the scroll-ins
are the home page's.

- **The mark is drawn.** On load its line drawing appears edge by edge from
  the top (39 edges, 17ms apart), then the three frames fill in one after
  another from .95s while the lines fade. The solid mark is what stays; the
  lines are only there for the drawing. The headline and its line rise 14px
  with it. On About and 404 the mark is too small for the line drawing
  (under 200px), so it just fades in.
- **The light lands on the panel.** The panel's wood is 160% of its
  height; it loads showing the dark top part and slides to the bottom part
  (1.8s), so the maple rises from the foot while the mark is drawn, and the
  dots fade in after it. Without the animation the wood is simply lit.
- **Posters and pillar rows come up as they scroll in**, tied to the scroll
  by `animation-timeline: view()` rather than a timer, with the second and
  third poster column a little behind the first. Browsers without scroll
  timelines show them in place.
- **Hover** on an app frame matches More from Wodiom: it lifts 8px with a
  .8° tilt (the other way on even cards), lightens to `--elevated`
  (`#3B342E`) and zooms its cover 5%; pressing scales it to .97.

Every animation starts from an undrawn or lower state and sits inside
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

Lector: clips scrubbed by the wheel, the example drum, and the keys pressed
on the newspaper.

- **Hero:** its poster, live. Rows of Japanese run off both sides of a plum
  panel; a box is dragged over one line of it, the English is painted across
  from the left, and the language bar appears, which is what Lector does. CSS
  only, 2.1s, and the English is the `<h1>` from the first byte: the Japanese
  over it is decoration that only exists while the animation runs. The rows
  slide past each other as the panel scrolls away.
- **The demonstration (`#demo`, scrubbed, span 2.2):** the media kit's game
  menu under one line, "Press ⌘⇧1 and draw a box." The clip stops on Lector's
  first pass. A second one in the recording swapped "before dawn" for "before
  nightfall", which the Japanese doesn't say. A phone shows a 1.78× crop, so
  the type reads, and moves across to the end of the line once it's in English.
- **The drum (pinned, span 2.4):** four examples, then the answer, one at a time, each with the same
  thing in Japanese over it. The faces are 70° apart on an axis
  (h/2)/tan(35°) behind them, so each meets the next at its edge like a prism
  and two never overlap; every face holds for 44% of its turn. On phones the
  drum lies flat: the next lines wait under the one being read, dimmer the
  further down, and move up in turn, so the screen is full. "Lector reads any
  of it." stays hidden until it is next.
- **The keys (the newspaper act, span 2.7):** "Or press ⌘⇧1" stands over the
  French page from the moment it slides in, and the keys go down as soon as the
  page stops (p 0.02 to 0.055); then the box is drawn, the English lands by
  0.58, and the clip holds on Lector's first pass, because the second one left
  a word over at the end of the quote. They
  used to have a pinned black screen of their own, and scrolling fast went
  past it. Once the article is in English the page's sidebar is painted out in
  the page's own colour and the site's headline is set in that column, on the
  article headline's line (`.peak__paint`, `.peak__copy`), which is what Lector
  does to a page. Both are placed in `--cw`, the width the clip is drawn at to
  cover the stage, so they stay on the column at any window shape. Never put a
  dark scrim there: it hid the translation as it landed.
- **Layout:** the German window beside its heading, then eight cells, one fact
  each, with the text before (dim) and after (ink) drawn large. Each caption
  says what its example shows.
- **Languages:** the icon's tablet as a Rosetta stone (`lector-slab.webp`):
  "Read any screen" in six scripts, each line cut in turn in its reading
  direction when the stone comes into view, drawn as live text through the
  page's `#engrave` SVG filter.
- **Pricing on a phone** puts Translate first and Free last, so a tap on Buy
  lands on the plan the page is about.

On phones the newspaper runs the full width, cropped to the article, and the
recipe is a 1.37× crop, so their type can be read.
Cabinet Grotesk is self-hosted there (`lector/assets/fonts/`). The demo clip
right under the hero would otherwise download alongside the page, so
`lector.js` holds its sources in `data-src` and `data-src-mobile`, which the
engine doesn't read, and hands them to the engine (as `data-sc-src` and
`data-sc-src-mobile`) at the window `load` event or on the reader's first
scroll, tap or key press. With Save-Data on, only the reader's first move
starts it; under reduced motion it never loads.

Viaduct's demonstration follows one real extension, Dark Reader, through the page:

- **Hero:** the poster, live, with the headline as the puzzle. Two jigsaw
  pieces (inline SVG) fill the panel: the teal one says "Chrome extensions",
  the graphite one "now fit in Safari.", one sentence and the buttons. The app's
  icon sits across the seam between them, because that is what Viaduct is. On
  load the pieces close on each other while the icon waits over the seam a
  little larger; then it is pressed in and the pieces give a few units. Never
  fade the icon in: the page is about a fit. Transforms only, so the headline
  is painted on the first frame, and no shadow filter on the pieces, which
  WebKit cuts off at the panel's edge while they move. Phones have their own
  drawing (`.hero__piece--tall`) with each half of the headline on two lines.
  No extension, web page or screenshot goes in the hero: Dark Reader's popup
  stood here until December 2026, a Google Translate bubble was tried after it,
  and the owner wanted neither.
  Beside the sentence and the buttons is the 9to5Mac badge (`.hero__badge`):
  the outlet's name, the biggest word in it, between two laurel branches. It is
  as tall as the words next to it and its right edge is the headline's, so it
  belongs to the text block; alone in the corner under the icon it floated, and
  the owner sent that back, as he did a small teal jigsaw tag before it. Under
  1161px wide or 621px tall it goes below the buttons, on their left edge, and
  the panel grows by `--award`. It leads to the quote (`#press`), not off the
  page. No outlet's logo goes on it.
  Phones drop its last line, so it clears Safari's toolbar on the first screen.
- **The demonstration (`#how`, pinned, span 4.3, the page's peak):** one
  Safari window from start to finish, under a headline that changes four
  times. The Dark Reader listing arrives the way Safari gets it, with Google's
  "Switch to Chrome?" card, the banner and a dead button. The card goes, the
  button lifts out of the page, its word rolls from Chrome to Safari letter by
  letter while the teal floods in behind, and it settles back; the banner
  fades and the listing moves up. That leaves exactly the first frame of the
  recording, which takes over at p 0.54: the click (0.62), the build,
  Installed (0.79), Remove from Safari (0.83), Dark Reader's popup (0.91).
  The page parts are planes cut from a capture, the button is markup, and the
  clip holds its first frame until the handover, so the swap can't be seen.
  The clip is 4.7 MB, so it waits in `data-src` until the reader's first
  scroll, tap or key press.
  All of it is CSS keyed off `--sc-p`; `viaduct.js` measures where the lifted
  button travels to and each word's width. While the fill turns teal under it
  the label goes light first and dark last (`--t1`, `--t2`), so the two never
  meet at the same grey. The four headlines swap over .008 of the scroll, so
  the line is never blank. On phones the view follows the pointer across the
  window instead of shrinking it, and Dark Reader's icon and name stay above
  it, because the crop leaves them out.
- **What converting misses:** four breaks in plain words, each struck out and
  answered as its row comes into view.
- **Features (`#features`):** a second piece of the jigsaw as wide as the
  hero's panel, its knob on top (`.proof`), so the middle of the page has the
  poster's colour and scale too. Its headline runs across the top; under it
  one Safari window stands on the piece's foot and shows four extensions doing
  their job (`.work`), and the list beside it names them with one line each.
  A page appears as Safari has it; then the part the extension adds slides in,
  the way a piece goes into the jigsaw, and the rest of the page goes dark:
  YouTube's dislike count, a translation, a Steam game's lowest price ever, a
  key on every link. Each page shows whole, cut only between its own rows and
  columns; the camera moves closer where the part would be too small to read
  (Steam, and all four once the window is nearly square, as on a phone), and
  the dislike count lifts off its page. On a tablet the names go under the
  window two by two; on a phone held sideways they stand beside it.
  They take turns while the window is on screen (5.4s each, the row's tint
  filling as it runs), wait while the pointer or the keyboard is on the list,
  and stop for good once a name is pressed. Without the script each name is a
  link to that extension's guide; with reduced motion each page is simply
  there. It shows results and never an install: 21 recordings of extensions
  being added stood here for a day in December 2026, and the owner's answer
  was that nobody cares about the install and nobody watches twenty clips.
  Only an extension seen working in Safari may join, and one that disappoints
  comes off. The piece's top edge is one
  flat colour, so the knob meets it wherever it sits. Then four pieces of
  the same jigsaw (`.jig`, 1280px at most), two by two: importing, iPhone and
  iPad (`#iphone`), weekly updates, a new Mac. `viaduct.js` draws each piece's
  outline to fit its box, with the knob of the hero's piece and a socket one
  gap larger, so the seam is even all round. The outline clips the content
  too: the iPad runs on into its piece's own knob, like the print on a real
  puzzle, so keep a picture behind any knob it passes. Sizes are in `--s`, one
  unit of the 1280 layout, and `--kh` is how far a knob reaches in, which is
  what text keeps clear of. Under 720px the pieces stack, words first, each
  handing its knob down to the next. They lie a little apart and come together
  once as they scroll in; then the ticks land and the week runs to the day of
  the update. Reduced motion has them together from the start, and without the
  script they are plain rounded panels. Pictures cut from the app's own
  Settings stood here before (the switch, Export and Import, the device sheet);
  the owner found them out of place. Show where an extension ends up, never the
  control that sends it there. Shortcuts and self-updating are rows in the
  questions. A search over all the guides ("Find your
  extension") stood here for a day in December 2026; the owner didn't like it.
- **Claude in Chrome no longer works in Safari** and is on no Viaduct page but
  its own guide, which says so (`gone` in build.js: no steps, no recording).
  From 1.0.102 its panel is a claude.ai page that can't sign in inside a
  Safari extension. Lavaduct's Claude pages are about Firefox and stay.
- **Press:** two people who tried it, side by side right above the price, and
  stacked on phones: 9to5Mac's Indie App Spotlight first, then MacGeneration's
  hands-on, translated. Each is one sentence with its source, in Gambetta
  italic (Fontshare, `assets/fonts/gambetta-400-italic.woff2`, declared in
  `viaduct.css`) with a large teal opening mark hung in the margin, or above
  the words on phones. In the headline face it read as one more headline of
  ours. This is the only serif and the only italic on the site, and it is for
  quoting someone else. Quote what was written: 9to5Mac's "any Chrome
  extension" stays out, because Viaduct refuses some.

Xcode is told one way everywhere: you don't need it, and it's free and
recommended. The hero, the guides' first step and the questions all start from
"no", and every recording is cut so its card never says "Building the Xcode
project" under a hero that says "Now without Xcode". The Pro card says "No
7-day limit" rather than "stay installed", which without Xcode is Viaduct
adding them back.

Under reduced motion the hero stands together from the start, the button still
changes with the scroll but nothing travels, and the clip never loads: its
still is the last frame, with the popup open.

Spyglass: the page's own behaviour is in `spyglass/assets/spyglass.{css,js}`.

- **The hero is its poster, live:** one screen, never pinned. A rounded panel
  in the poster's glass (`#25312F` to `#0E1312`, 10px in from the window), the
  headline in one cream colour, and the brass telescope running off the foot.
  Laid out in `--u`, one unit of a 1440 by 880 layout; everything on the
  telescope is a fraction of `--s`, the width of its square picture, and
  `--lx`/`--ly` are where the centre of the glass lands. The telescope is
  drawn from `brand/spyglass/telescope.py` (outside this repo): the same
  parts, angle and brass as the icon, redrawn clean, as two pictures, the tail
  and the barrel that slides out over it. Never turn, recolour or glow it.
  - The glass is an ellipse turned to the barrel's angle (45.83°) that clips
    `.gx-level`, a square turned back level, where the previews lie. Each
    preview has `z` (its width over the glass's), `x`/`y` (the point of it at
    the glass's middle) and `ar`; pick them so the text's left edge is inside
    the glass. At rest it shows the README from the poster, so the poster on
    the home page opens into the very same picture.
  - On load the barrel is pulled out and the first file goes in. Then the
    files the sentence names follow, one every few seconds: each waits at the
    lower right under its Finder name, moves up into the glass, and its
    preview comes into focus (a copy blurred in the file itself, then the
    sharp one) while the focus ring's ribs turn. It goes through the seven
    once and stops. The words are the controls: pressing one opens that file
    and ends the tour, and so does pressing the telescope. Pointing at the
    words holds it. Under reduced motion the words swap the picture at once.
  - Never a bare circular lens ("it goes back to the circles, they still look
    bad"), and never one file type per scroll step.
- **Every format (`#what`):** sixteen files as Finder's icon view shows them,
  all at once, under "Press Space on any of these." The one under the pointer
  is selected the way Finder does it, and Space opens its real preview in a
  Quick Look window that grows out of the icon; Space or Escape closes it, the
  arrows go to the next file, and a click or tap works too ("Tap any of these"
  on touch screens). The words under the window are the format's extensions
  and one fact. They are in the page's markup, hidden from sight until the
  window shows them, and written out under each file without JavaScript.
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

The Drive act pins wherever the screen can hold it and motion is allowed,
touch or not: the wide layout at 1024px and up, 620px tall, and an upright one
(`html.tall`) below 1024px held portrait, 500px tall or more. `spyglass.js`
decides once, before the engine mounts: it adds `html.pin` (plus `html.tall`)
and promotes the act's `data-pin-*` attributes to `data-sc-*`, taking
`data-tall-*` instead where the upright layout has its own timing. A rotation
or resize that crosses into another mode reloads the page. Landscape phones
and reduced motion get the three windows stacked with their captions. Upright,
the heading gives way to the captions in one band (`data-tall-cue`, span 3.2)
and the windows share one frame below it, centred in the remaining height.

At 640px and below, full screenshots would shrink past reading size, so they
crop, and the Quick Look window shows a square render of the file instead. The
Drive windows sit in `.dv-shot` frames cropped to the stub's JSON line, the
card's title and the doc's heading; pinned, the card and doc share a 1.25
frame and the stub keeps its strip at the top of it. Settings shows only the
Formats pane, cropped to its switch list. One container-query crop
drives both: each frame sets `--fa` (its aspect), `--z`, `--fx` and `--fy`
inline.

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

- `lector/assets/lector-overview.mp4` (1600×1000, 30fps, crf 23, 47s): the
  video page's demo, the media kit's `lector-translate-game`,
  `lector-grab-scan` and `lector-translate-news` whole and in that order,
  scaled to 1000 high and padded with the page's canvas.
- `*-thumb.jpg` beside `lector-overview`, `viaduct-install`, `viaduct-drop` and
  `lavaduct-convert`: a frame from each at 11, 24, 15 and 12.5s
  (`ffmpeg -ss <s> -i <clip> -frames:v 1 -q:v 3`), the video page's poster and
  the thumbnail Google shows.
- `<app>/assets/<app>-appicon-dark-160.webp` and
  `viaduct/assets/viaduct-icon-dark-160.webp` — each icon at 160px, 3 to 4 KB,
  for every place it is drawn at 40 to 64px (home page, footer, guides). From
  the PNG below: `cwebp -q 90 -alpha_q 100 -resize 160 160`. The PNGs stay
  the favicons, touch icons and manifest icons.
- `viaduct/assets/viaduct-{iphone,ipad}-dark-reader.webp` (560 and 860 wide):
  Dark Reader converted by Viaduct, its popup open in Safari on Wikipedia's
  "Jigsaw puzzle", captured in the iOS Simulator (iPhone 17 Pro, iPad mini).
  Convert with `viaduct <store link> --platforms ios --no-build --ci`, build
  the project for `iphonesimulator`, `simctl install` it, then allow it in
  Settings › Apps › Safari › Extensions, All Websites included. The frames
  round them are CSS. Wikipedia's text and photo are credited in
  `viaduct/license.html`.
- `viaduct/assets/viaduct-mac-dark-reader.webp` (1000×625): the left of the
  kit's `viaduct-safari-extension-running.png`, its page dimmed 60% toward
  `#0F1413` except the toolbar and Dark Reader's popup.
- `viaduct/assets/viaduct-device-install-dark.webp`: the kit's capture predates
  the app's slate teal, so its old accent `#21AF9F` was moved to `#5E8F8B` (hue
  kept, saturation ×.42, brightness ×.82, saturated teal pixels only). Replace
  it when the kit has a new capture.
- `viaduct/assets/viaduct-icon-dark-512.webp` — the app icon for the hero and
  the notch of the general guides.
- `spyglass/assets/spyglass-appicon-dark-320.png` — Spyglass icon.
- `viaduct/assets/viaduct-icon-dark.png` — Viaduct icon (256px, web).
- `lector/assets/lector-appicon-dark-320.png` — Lector icon (favicon, touch
  icon, manifest), the Dark rendition of the app's `AppIcon.icon`;
  `lector/assets/lector-mark.png` is the tablet alone, for the nav pill;
  `lector/assets/lector-slab.webp` (1600×1998) is the tablet with its carvings
  filled in: the outline is straight edges with round corners fitted to the
  icon's, lit from the top left, with a rim on the lit side and fine grain.
- `lector/assets/lector-demo.mp4` (1728×1080, 30fps, crf 21) and `-m.mp4`
  (1440×900, 24fps, crf 27): the media kit's `videos/lector-translate-game.mp4`,
  2.3-4.5s at 1.1x, 4.5-6 at 6x, 6-7 at 1.25x, 7-7.4 and 8.6-8.93 at 1x, last
  frame held 0.8s, a keyframe every 8. `lector-translate.mp4` (1556×1080, 30fps,
  crf 20) and `-m.mp4` (1080×750, 24fps, crf 24): `videos/lector-translate-news.mp4`,
  its frame at 3.3s held 1.2s, then 3.3-4.42 at 0.737x, 4.42-5.02 at 0.94x,
  5.02-5.45 at 2.7x, 5.45-6.2 at 0.67x and 7.66-7.98 at 1x, last frame held to
  8s. The CSS times on `.peak` are fractions of that. `-poster` and `-done` are
  each clip's first and last frames.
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
- **The mark** is three rectangular frames, each passing through the next,
  drawn flat in one ink (picked by the owner on 2026-12-24; it replaced the
  folding rule opened into a W). It is a symbol, not a letter. The files and
  their construction are outside this repo, in `brand/wodiom/mark/`:
  `build_mark.py`, and `svg/` with the solid mark, a small cut with wider gaps
  for a bare mark under 40px wide, the line drawing for 200px and up, and the
  lockups with the name.
  - One ink: ivory `#F1E8DA` on the paper or the wood. Never redrawn, rotated,
    mirrored, shaded or outlined, and never placed inside an app icon.
  - On the home page it is inline SVG: the 39 edges of the line drawing, one
    `<path>` each so they can be drawn in turn, and the six shapes of the
    solid mark, grouped by frame (`--f`). About and 404 carry the solid mark
    alone, as one path.
  - The name in the studio nav and the footer is "Wodiom" in Satoshi Bold,
    outlined to paths, so there is no font to load.
  - `assets/favicon.png` (512×512) is the Wodiom app icon (the ivory mark on a
    paper tile, rounded, transparent corners), resized from the 1024px master
    `Icon-iOS-Default-1024@1x.png` after converting it from Display P3 to
    sRGB. For `<link rel="icon">` and the manifest. `assets/apple-touch-icon.png`
    (180×180) is the same icon with 22px of the master cropped off each side
    and flattened onto the tile's own colour, since iOS fills transparency
    with black before applying its own mask. The app icon is used only where
    the mark sits on a tile. The icon links carry `?v=N`.
- `assets/wodiom-appicon-160.png` is the footer icon on the studio pages:
  the same app icon at 160px, drawn at 40px.
- `assets/og-home.jpg` (1200×630) is the studio pages' social card, in the
  home page's look: the wood panel with its dots, the ivory mark and the
  headline in cream (2026-12-24, `?v=7`). It is rendered from
  `assets/studio.css` itself, so the wood matches the home page panel
  exactly. It names no apps, so a new app does not mean a new card.
- Media-kit screenshots (source: Google Drive → "My Drive/media kits", mounted
  locally) converted with `cwebp -q 82 -resize 1800 0`. Every shot is captured
  with the app in dark mode; the `-dark` suffix is history, there is no second
  variant to swap to.
  - `spyglass/assets/formats/<format>-{2000,1000}.webp` (16:10) are the
    previews in the Quick Look window, encoded from the media kit's
    `mediakit/screenshots/` dark renders (converted from Display P3 to sRGB
    first) with `cwebp -q 82 -m 6 -sharp_yuv -resize 2000 0` and
    `-resize 1000 0`. `design` and `video` were rendered for the site at
    1000×625, and `drive.webp` is the Drive card without its window.
  - `spyglass/assets/lens/<format>{,-1x}.webp` are the same files rendered
    small enough to read in the telescope and on a phone (620×620 points, the
    notebook 620×1040, the video 900×620, `readme` 760×760), all with
    Spyglass's own `Tools/PreviewHarness --dark`. `-soft.webp` is the same
    picture out of focus, 96px wide. `Harbor at dusk.procreate` holds artwork
    drawn for the site. `City lights from orbit.mkv` is made from NASA photo
    iss045e176195 by Kjell Lindgren, which is in the public domain; photos by
    ESA or CSA astronauts are not.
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
  - `spyglass/assets/spyglass-{tail,barrel}{,-2x}.webp` (alpha) are the
    telescope, rendered from `brand/spyglass/telescope.py` at 2800×2792 and
    cropped to what they hold: the tail starts at 9.5%, 34.957% of the square
    and is 57.714% wide, the barrel at 39.214%, 1.289% and 60.571%. The glass
    is centred at 80.566%, 20.264%. `spyglass.css` carries those numbers, and
    `spyglass.js` redraws the ring's ribs in the same 4096-unit space.
  - `viaduct/assets/viaduct-{main,developer}-dark.webp` and
    `viaduct-step-{select,convert,succeed}-dark.webp` (1800×1324).
    `viaduct-main-dark.webp` is the exception: re-encoded at 1400×848, cropped
    to the window rect and trimmed below the Choose extension button, because
    the app's own empty space below it was half the height of the slot.
  - `viaduct/assets/viaduct-store-install.mp4` (900×614) + poster: the old
    uncut Chrome-Web-Store-to-Safari install capture. Not on the page: the
    store and the app have both changed since it was recorded.
  - `viaduct/assets/viaduct-install.mp4` (1440×810): the media kit's
    `videos/viaduct-install-from-chrome-web-store.mp4`, padded and encoded for
    scrubbing at 20fps, no audio, for the guides:
    `ffmpeg -i <src> -an -vf "tpad=start_mode=clone:start_duration=3.3:stop_mode=clone:stop_duration=4.4,fps=20,scale=1440:810:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -tune stillimage -crf 25 -g 10 -keyint_min 10 -sc_threshold 0 -movflags +faststart viaduct-install.mp4`.
    `viaduct-install-poster.webp` is its first frame, and lies behind the
    piece on the guides with no recording of their own.
  - `viaduct/assets/viaduct-demo.mp4` (1920 wide, 24fps, crf 26) and `-m.mp4`
    (1440, 20fps, crf 28): the product page's cut of the same recording,
    21.25s. Its first frame is held 11.47s, which is what puts the handover at
    p 0.54, and its last 0.9s. In between, 2.2-4.9s of the source at 1.5x,
    4.9-6.9 at 1.2x, 7.84-8.4 at 0.672x (6.9-7.84, where the card names Xcode,
    is left out), 8.4-11.3 (the build) at 8x, 11.3-13.3 at 1.25x, 13.3-15.4
    at 1.5x, 15.4-16.5 at 6x and 16.5-17.35 at 0.85x, with a keyframe every
    0.3s from 11.4s. The store button's old cyan is graded to slate teal in
    `crop=840:150:1080:212` until 13.28s
    (`colorchannelmixer=rr=.634:rg=.366:rb=0:gr=.037:gg=.963:gb=0:br=.25:bg=0:bb=.75`).
    `viaduct-demo-end.webp` is its last frame. Change the span or the holds and
    every cue in `.demo` moves with them.
  - `viaduct/assets/viaduct-demo-{top,body,banner,nag}.webp`: the planes the
    demonstration starts on. `top` and `body` are the clip's own first frame,
    cut at y 212 with the button and the pointer painted out, so they line up
    with it to the pixel. The banner and the card are from the live Chrome Web
    Store in its dark mode, captured in Playwright WebKit at 1472×900 @2x
    (the store treats it as Safari). Their positions in `.demo` are fractions
    of the 1920×1080 frame.
  - `viaduct/assets/viaduct-dark-reader-safari.webp` (1400×1071): Dark Reader
    running in Safari, shown on the Dark Reader guide. From the media kit's
    `viaduct-safari-extension-running.png`, converted to sRGB, cropped to its
    top-left 1700×1300, then `cwebp -q 82 -m 6 -sharp_yuv -resize 1400 0`.
  - `viaduct/assets/viaduct-device-install-dark.webp` (1120×1520) and
    `viaduct-settings-devices-dark.webp` (1360×1898): 2x captures of Viaduct's
    "Install on iPhone or iPad" sheet and of Settings → Extensions with the
    "Install every extension on" device list. The stills on the iPhone and
    iPad topic guides.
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
    rather than scrub them.
  - The step times each recording is annotated with live in `VIDEOS` in
    build.js; a re-encode that shifts the footage has to re-read them.
  - `viaduct/assets/work/<slug>{,-without,-part}.webp`: the four pages in the
    features panel, 1800×1280 (a 900×640 page at 2x), and the part each
    extension adds, cut out of its own capture (Vimium's is only its tags,
    with alpha). Real captures of Safari Technology Preview 27 with the
    extension converted by Viaduct CLI 3.2.0, taken with and without it on
    the same page. `safaridriver` opens the page in a clean window with no
    logins, and loads the converted extension's `Resources` folder through
    `POST /session/<id>/webextension` (Safari asks for access to each site;
    the window has to be on an unlocked screen to be drawn). YouTube's
    recommendations are hidden, so nobody else's videos show, and both
    YouTube pages have the film at 0:18. The film is Blender Studio's Charge
    (CC BY 4.0) and Wikipedia's text is CC BY-SA 4.0 (`viaduct/license.html`
    credits both); Wikipedia's photos are in the public domain. The Steam
    page carries Hollow Knight's own store art, which has no such licence.
    Amazon asks a driven browser to prove it's human, so Keepa has to be
    taken by hand. Where each part sits and how close the camera comes are
    the `.shot--<slug>` lines in viaduct.css.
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
    its install. The one to four seconds in which the card reads "Building the
    Xcode project" are cut from every web copy, and from `viaduct-install`,
    `viaduct-drop` and `viaduct-batch` with their phone cuts; the kit masters
    keep them. A new recording needs the same cut, and its `on` moved back by
    as much.
  - `viaduct/assets/icons/<slug>.webp` (128×128, alpha): each extension's own
    icon, the largest one its Chrome Web Store package declares (from the
    project's GitHub repo for uBlock Origin, ClearURLs, xBrowserSync and
    Refined GitHub, whose store packages didn't download), then
    `cwebp -q 90 -alpha_q 100 -m 6 -resize 128 128`. Shown at 32px in the hub's
    tables and at 84px in the notch of the extension's own guide.
    Tampermonkey's is black on nothing, so it stands on a light plate.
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
