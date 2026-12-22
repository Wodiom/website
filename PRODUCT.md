# wodiom.com

## What this is

The public website of Wodiom, a studio selling focused,
native Mac apps. Static HTML on GitHub Pages (custom domain wodiom.com),
zero build step except `viaduct/extensions/build.js`, `assets/guides/build.mjs`
and `assets/cli/build.mjs`.

## Register

Brand / marketing. Design IS the product here: the site must sell $9–$19
one-time utilities, plus Spyglass's optional Spyglass Drive subscription, to
design-conscious Mac users. Pages: studio landing (`/`),
five product pages (`/spyglass/`, `/viaduct/`, `/lavaduct/`, `/lector/`, `/lampblack/`), SEO extension guides
+ hub (`/viaduct/extensions/`), 10 topic guides (`/viaduct/guides/`, four of them on iPhone and iPad), privacy pages,
and the two command-line tools' pages, Viaduct CLI (`/viaduct-cli/`, Safari) and
Lavaduct CLI (`/lavaduct-cli/`, Firefox), each with its docs (`<tool>/docs/`).
Lector, Spyglass, Lampblack, Lavaduct and both CLIs also have guides and
comparison pages (`/<app>/guides/`, `/<app>/vs/`): each answers one search,
gives the free or built-in route first where one exists, and says when the
competitor is the better pick. They bring search visitors to the product page.

## Audience

Mac users who care how software looks and feels; developers and power users
(Viaduct, and Spyglass's format previews), Google Drive users on macOS
(Spyglass's Drive plan), people who keep hitting text on their Mac's screen
they can't select or read (Lector), Firefox users on Windows, Linux or
macOS who need a Chrome-only extension (Lavaduct), and people who use the
Dark icon style and have a few icons in the Dock that stay bright (Lampblack).
The CLI pages are for extension developers porting their own extension (CI
checks, signing, iOS, AMO). They sell nothing: no pricing, and every "Start
using" goes to the docs. One line sends people who would rather click than
type to the app (Viaduct for Mac, or Lavaduct), and one to the other browser's
CLI.

## Conversion paths

- Viaduct: free GitHub download, and one Polar checkout link that opens in
  Polar's embedded checkout (`data-polar-checkout`, set up as for Lector
  below): Viaduct Pro ($19), with `data-product="Viaduct Pro"`, which
  `analytics.js` reports as the Buy event's product. Under the cards, one
  line points Firefox users to Lavaduct at `/lavaduct/`; no license covers
  both apps. Nav, hero and footer Buy links go to `/viaduct/#pricing`. Keys
  sold earlier still work: Gumroad keys and keys that covered both browsers
  unlock Viaduct and Lavaduct, and keys that only covered Firefox unlock
  Lavaduct, not Viaduct. The site never names the old tiers.
- Lavaduct: free download from the GitHub releases page of Wodiom/Lavaduct-app
  (the asset names carry the version, so links go to `/releases/latest`), and
  one Polar checkout link as Polar's embedded checkout, set up as Lector's:
  Lavaduct Pro ($19, `data-product="Lavaduct Pro"`) on the lava band card,
  centred beside Free. Nav and hero Buy links go to `/lavaduct/#pricing`.
  Viaduct keys that covered Firefox and Gumroad Viaduct keys unlock Lavaduct.
- Lampblack: free download from GitHub (`Wodiom/Lampblack`, the DMG at
  `/releases/latest/download/Lampblack.dmg`) and one Polar checkout link as
  Polar's embedded checkout, set up as Lector's: $9 once,
  `data-product="Lampblack"`, on the one price card. There is no trial; the app
  asks for the key before it changes an icon. Nav and hero Buy links go to
  `/lampblack/#pricing`.
- Spyglass: GitHub download that asks for a license key on first launch (no
  trial); Get Pro ($9 once) and Get Drive ($4/month) each open their own Polar
  checkout link as Polar's embedded checkout, set up the same way as Lector's
  below. Gumroad keys bought before the move still activate.
- Lector: free GitHub download; Buy Text, Buy Translate and the $6 Text to
  Translate upgrade each open their own Polar checkout link
  (`buy.polar.sh/polar_cl_…`, one product each) as Polar's embedded checkout:
  the links carry `data-polar-checkout` (dark theme) and the page loads the
  pinned `/assets/polar-checkout-0.6.0.js`, so checkout opens in an overlay on
  the page. Its CSP allows `frame-src https://buy.polar.sh https://polar.sh`,
  and the host must stay under Polar's Settings › Embedding (wodiom.com,
  magicelklabs.com for old Lector builds, and localhost:4610 are listed). The
  plain Buy buttons scroll to the pricing cards. Gumroad keys bought before the
  move still activate.
- Gumroad checkout is Gumroad's own page, full tab. Don't frame it (modal/iframe):
  Gumroad rejects paid orders without its `_gumroad_guid` cookie, which Safari,
  iOS browsers, Brave and Chrome incognito block in a third-party frame.
- Attribution: `/assets/attribution.js` (on every page, so a tag on the landing
  page survives the click through to a product page) remembers where the visit
  came from for the session (`?ref=macapp.supply`, `?utm_*`, or another site's
  referrer) and adds it to every Gumroad link as `referrer=https://macapp.supply/`
  (what Gumroad's Referrers table shows) plus `utm_source`/`utm_medium`/
  `utm_campaign` (Gumroad's UTM links need all three; defaults `referral` /
  `wodiom`). Polar checkout links get the same `utm_*` tags, which Polar
  keeps in the order's metadata; with no tag, the referrer's host is the source.
- Phones: `/assets/handoff.js` turns Download into Send to Mac, a share sheet
  with the product page's address. The address carries the visit's own tags,
  so a video opened on a phone still gets credit for the sale on the Mac.
- Analytics: Umami Cloud via `/assets/analytics.js` (cookieless, no consent
  banner). Page views and sources come from Umami itself; the script adds
  `Buy` (Gumroad `/l/` links and Polar checkout links, named by the link's
  `data-product` or else its `POLAR_CHECKOUTS` table) and `Download` (GitHub release links) events
  with a `product` property. The privacy pages disclose it under "This website".

## Constraints

- Static, no framework, no bundler.
- Keep URL slugs, anchor IDs (`#how`, `#features`, `#pricing`, `#faq`, `#get`),
  and checkout attributes (`data-gumroad-*`, `data-polar-checkout`,
  `data-product`) stable.
- Design system lives in DESIGN.md.
