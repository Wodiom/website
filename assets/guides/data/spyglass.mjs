// Spyglass guides and comparison pages. Facts are from Spyglass 2.2.0 (released December 13, 2026)
// and the competitor sources linked on each page. Don't add features from the unreleased main branch.

// The guides and comparisons went up on UPDATED. Pages rewritten for 2.2.0 carry REVISED.
const UPDATED = '2026-12-01';
const REVISED = '2026-12-22';
const DMG = 'https://github.com/Wodiom/spyglass/releases/latest/download/Spyglass.dmg';

const shot = (name, alt, caption) => ({ src: `/spyglass/assets/formats/${name}-2000.webp`, w: 2000, h: 1250, alt, ...(caption ? { caption } : {}) });

// Per-format pages ("Previews by file type"). Facts are from Spyglass 2.2.0 (released December 13, 2026,
// installed in /Applications on the test Mac): its README, the preview and thumbnail extensions'
// QLSupportedContentTypes, and the renderers in Preview/Renderers and SpyglassKit/Sources/Formats.
// Checked by Wodiom on macOS 27.3 on December 18, 2026:
// - Without Spyglass: `pluginkit -e ignore` on com.spyglass.app.preview and .thumbnail, then `qlmanage -p`
//   on the sample files in spyglass/samples/formats (and test files made in /tmp), then switched back on.
//   CoreTypes.bundle and `lsregister -dump Type` show which extensions macOS itself knows.
// - With Spyglass: `qlmanage -p` on the same files (every one routed to Spyglass), images rendered with
//   Tools/PreviewHarness (`--dark --size 1000x625`) into spyglass/assets/formats/<name>-2000.webp.
// - Free tools run on this Mac: /usr/bin/tar (bsdtar 3.5.3), /usr/bin/openssl (LibreSSL 3.3.6), unzip,
//   Console's and Books' CFBundleDocumentTypes, Blender 5.3.1's bundled io_scene_gltf2 add-on.
// - Third parties read on December 18, 2026: github.com/Oil3/Mkv-Quicklook (README) and
//   github.com/iina/iina/issues/3816 (open; links VidPreview).
// Left out: .env, because files named exactly .env or .env.local are public.data or a dynamic type,
// which macOS never hands to Spyglass (checked: both showed a generic icon; only name.env files work).
const CHECKED = '2026-12-18';
const PRICE = `<p>Spyglass is $9 once for all your Macs and runs on macOS 14 Sonoma or later. It asks for a license key the first time you open it, and Quick Look shows its previews once the key is in. The same purchase covers Markdown, code, archives and the other formats in these guides.</p>`;

const FORMATS = [
  {
    slug: 'play-mkv-video-quick-look-mac',
    name: 'MKV, WebM, AVI and FLV',
    title: 'Play MKV, WebM, AVI and FLV videos in Quick Look on a Mac',
    description: 'Quick Look shows a blank placeholder for MKV, WebM, AVI and FLV files. Which codecs Spyglass plays when you press Space, which it can\'t, and the free options.',
    h1: 'Play MKV files in Quick Look, plus WebM, AVI and FLV',
    crumb: 'MKV, WebM, AVI and FLV',
    blurb: 'Plays H.264, HEVC, VP9 and AV1 video in Quick Look and names tracks macOS can\'t decode.',
    answer: `<p>Press Space on an .mkv, .webm, .avi or .flv file and Quick Look shows a blank placeholder with the file's name and size. macOS's video framework doesn't open these containers, even when it has a decoder for the video inside. Spyglass reads the container itself and plays the video in Quick Look with the decoders macOS already has. Tracks no Mac decoder handles, such as DTS audio, are named instead of played.</p>`,
    media: shot('mkv', 'An MKV video playing in Quick Look, with a note along the top saying its DTS audio can\'t be played on this Mac', 'An MKV with H.264 video and DTS audio: the picture plays, and the note names the track that can\'t.'),
    before: `<p>On macOS 27.3, all four formats get the same treatment: a dashed, empty placeholder where a picture would be, then the name, kind, size and date. No frame, no length, no list of tracks. The kind line depends on which apps you have installed, but the preview stays empty either way.</p>`,
    spyglass: {
      html: `<p>Spyglass hands the frames to the decoders built into macOS: H.264, HEVC, VP9, AV1 (on Macs with an AV1 decoder) and MPEG-4 Simple Profile video, and AAC, MP3, AC-3, E-AC-3, FLAC, Opus, Vorbis and PCM audio. The player has play and pause, a scrubber, mute and an info button. The info panel lists every video, audio and subtitle track with its codec, picture size, frame rate, channels and language. Matroska audio files (.mka) get a small audio player with the same details.</p>
<p>Finder's icon view uses a frame from the video as the file's thumbnail, so a folder of MKV files stops looking like a row of identical icons.</p>`,
      table: {
        head: ['File', 'Video', 'Audio', 'In Spyglass'],
        rows: [
          ['MKV', 'H.264', 'AAC', 'Plays'],
          ['MKV', 'HEVC', 'AC-3', 'Plays'],
          ['MKV', 'H.264', 'DTS', 'Video plays; a note says DTS audio can\'t be played'],
          ['WebM', 'VP9', 'Opus', 'Plays'],
          ['AVI', 'H.264', 'None', 'Plays'],
          ['AVI', 'MPEG-4 Simple Profile', 'MP3', 'Plays'],
          ['AVI', 'MPEG-4 Advanced Simple', 'None', 'A details card saying the video can\'t be played'],
          ['FLV', 'H.264', 'AAC', 'Plays'],
          ['FLV', 'Sorenson Spark', 'Nellymoser', 'A details card naming both tracks as unplayable'],
        ],
        note: 'Sample files checked by Wodiom with Spyglass 2.2.0 on macOS 27.3 on December 18, 2026.',
      },
    },
    more: [
      {
        h: 'What Spyglass can\'t play',
        html: `<p>It only plays what macOS can decode, so these tracks are listed but not played: Xvid and DivX video with B-frames (MPEG-4 Advanced Simple Profile, which macOS doesn't decode), VP8, Theora, MPEG-2 and WMV video, and DTS and TrueHD audio. If a file has a second audio track Spyglass can't play but a first one it can, it plays the first without a warning. If nothing in the file can play, you get a card with the format, length, size and tracks instead of a player.</p>`,
      },
    ],
    free: `<p>Free players such as <a href="https://iina.io/">IINA</a> open MKV files in their own window. IINA doesn't add a Quick Look preview; that's an <a href="https://github.com/iina/iina/issues/3816">open feature request</a>.</p>
<p>For Quick Look itself, <a href="https://github.com/Oil3/Mkv-Quicklook">Mkv-Quicklook</a> is a free extension for .mkv files only. Its README says it's notarized and runs on macOS 11 Big Sur through 26 Tahoe. VidPreview, linked from that IINA request, is a free, open-source extension built on FFmpeg, and its author says to install FFmpeg with Homebrew first. These claim the same file types as Spyglass, and macOS uses one extension per type, so leave only one of them switched on for MKV.</p>`,
    faq: [
      ['Does Spyglass convert the video?', '<p>No. It reads the file where it is and sends the frames to macOS\'s own decoders. Nothing is converted or written to disk.</p>'],
      ['Why does my MKV play without sound?', '<p>Its audio is probably DTS or TrueHD, which macOS can\'t decode. Spyglass shows a note naming the codec at the top of the preview.</p>'],
      ['Does it play .wmv files?', '<p>No. Spyglass handles the MKV, WebM, AVI and FLV containers. WMV video inside one of those is listed as a track that can\'t be played.</p>'],
    ],
    related: ['preview-srt-subtitle-files-mac', 'preview-cbz-cbr-comics-mac', 'best-quick-look-extensions-mac', 'quick-look-wrong-preview-fix'],
  },

  {
    slug: 'preview-cbz-cbr-comics-mac',
    name: 'CBZ and CBR comics',
    title: 'Preview CBZ and CBR comics in Finder with Quick Look',
    description: 'macOS shows only an icon for .cbz and .cbr comics. Page through a comic in Quick Look on a Mac, or list and extract its pages with the tar that ships with macOS.',
    h1: 'Preview CBZ and CBR comics on a Mac with the space bar',
    crumb: 'CBZ and CBR comics',
    blurb: '.cbz, .cbr, .cb7 and .cbt open on the cover, with ComicInfo details and page turning.',
    answer: `<p>macOS has no previewer for comic book archives, so pressing Space on a .cbz or .cbr shows an icon with the file's name and size. The tar command built into macOS can list and extract the pages for free. Spyglass opens the comic on its cover in Quick Look, and the arrow keys turn the pages. It reads .cbz (zip), .cbr (RAR), .cb7 (7-Zip) and .cbt (tar).</p>`,
    media: shot('comic', 'A .cbz comic in Quick Look: the cover, with the series, issue title, writer, artist and summary above it and Page 1 of 8 below'),
    before: `<p>A comic archive is a zip, RAR, 7-Zip or tar file full of page images. macOS doesn't define a type for .cbz, .cbr, .cb7 or .cbt, and Quick Look doesn't open archives, so Space shows an empty placeholder with the name, size and date. Nothing tells you which issue it is or what the cover looks like.</p>`,
    spyglass: {
      html: `<p>The preview opens on the cover with a page counter at the bottom. The left and right arrow keys or Page Up and Page Down turn the pages, and so does clicking the left or right side of the page. If the archive includes a ComicInfo.xml file, the format comic managers such as ComicRack write, the series and issue number, the title, the writer, the artist, the year and the summary appear above the page.</p>
<p>Pages come in the order Finder would sort their names, so page2 comes before page10. The <code>__MACOSX</code> folders that Archive Utility leaves in zips and hidden files are skipped. In Finder's icon view the cover becomes the file's thumbnail.</p>`,
    },
    more: [
      {
        h: 'Zip comics open fastest',
        html: `<p>A zip names every file in one directory at the end of the archive, so a .cbz opens with all its pages known and you can go straight to any of them. RAR, 7-Zip and tar files have to be read from the start. For those, Spyglass opens on the pages it found in the first second and the rest arrive while you read. Pages over 64 MB are skipped.</p>`,
        table: {
          head: ['Extension', 'Archive inside', 'How Spyglass reads it', 'Listed by macOS tar'],
          rows: [
            ['.cbz', 'Zip', 'Every page known at once', 'Yes'],
            ['.cbr', 'RAR', 'Front to back, pages arrive as they\'re found', 'Yes'],
            ['.cb7', '7-Zip', 'Front to back, pages arrive as they\'re found', 'Yes'],
            ['.cbt', 'Tar', 'Front to back, pages arrive as they\'re found', 'Yes'],
          ],
          note: 'Checked by Wodiom with sample comics on macOS 27.3 (bsdtar 3.5.3) on December 18, 2026.',
        },
      },
    ],
    free: `<p>The <code>tar</code> in macOS is bsdtar, which reads all four formats, RAR and 7-Zip included. To list the pages and copy one out:</p>
<pre><code>tar -tf issue-001.cbr
tar -xf issue-001.cbr -C ~/Desktop "issue-001/page01.jpg"</code></pre>
<p>Open the extracted image in Preview. A .cbz is an ordinary zip, so you can also rename it to .zip and double-click it to unpack every page. For reading a whole comic, a comic reader app is the better tool; Quick Look is for finding the right file.</p>`,
    faq: [
      ['Does previewing a .cbr extract it?', '<p>Spyglass copies the pages it reads into a temporary folder and deletes that folder when the preview closes. The comic file itself isn\'t changed.</p>'],
      ['What does ComicInfo.xml add?', '<p>The series, issue number, title, writer, artist, year and summary, shown above the page. Without it, you still get the pages.</p>'],
    ],
    related: ['play-mkv-video-quick-look-mac', 'preview-epub-quick-look-mac', 'view-zip-contents-without-extracting-mac', 'best-quick-look-extensions-mac'],
  },

  {
    slug: 'preview-srt-subtitle-files-mac',
    name: 'SRT, VTT and ASS subtitles',
    title: 'Preview SRT, VTT and ASS subtitle files on a Mac',
    description: 'Quick Look shows .srt and .ass subtitles as a blank icon or raw text. See every cue with its times, speakers and overlaps on a Mac, and search the lines.',
    h1: 'Preview SRT, VTT and ASS subtitle files with the space bar',
    crumb: 'SRT, VTT and ASS subtitles',
    blurb: 'SRT, WebVTT and ASS as a searchable cue list with times, speakers and overlaps.',
    answer: `<p>macOS has no type for .srt or .ass files, so Quick Look shows a generic document icon for them, and a .vtt file gets a plain text icon. Subtitle files are plain text, so any text editor opens them. Spyglass shows them in Quick Look as a searchable list of cues, each with its start and end time and how long it stays on screen, plus speakers and styles when the file has them.</p>`,
    media: shot('subtitles', 'An ASS subtitle file in Quick Look: the episode title, five cues, the styles and speakers, a search field and the cues with times, speakers and styles'),
    before: `<p>macOS knows WebVTT (.vtt) as text, but it has no built-in type for SubRip (.srt) or Advanced SubStation (.ass and .ssa). On our test Mac, a .vtt showed a text document icon, and a file with an extension nothing had registered showed a generic document icon with a question mark. If an app has registered .srt or .ass as text, you get the raw file instead: cue numbers, timing lines like <code>00:00:02,000 --&gt; 00:00:04,600</code>, and the <code>&lt;i&gt;</code> tags or <code>{\\i1}</code> codes around the words.</p>`,
    spyglass: {
      html: `<p>Spyglass reads SRT, WebVTT, ASS and SSA. The top of the preview gives the format, the number of cues, the running time, when the first cue starts and the last ends, and how many cues overlap. Below that are a search field and the cues. Markup is stripped, but italics stay italic, since they often mark a song, a sign or a voice off screen. Cues that overlap another are marked in orange, so a timing clash stands out.</p>
<p>Files in UTF-8 or UTF-16 open as they are. Older files that aren't Unicode are read as Windows-1252.</p>`,
      table: {
        head: ['', 'SRT', 'WebVTT', 'ASS and SSA'],
        rows: [
          ['Start, end and duration', 'Yes', 'Yes', 'Yes'],
          ['Italics kept', 'Yes', 'Yes', 'Yes'],
          ['Speaker', 'No', 'From <code>&lt;v Name&gt;</code> voice tags', 'From the Name field'],
          ['Styles listed', 'No', 'No', 'Yes'],
          ['Title', 'No', 'No', 'From <code>[Script Info]</code>'],
          ['Positioning codes', 'Removed', 'Removed', 'Removed'],
        ],
        note: 'From the Spyglass 2.2.0 subtitle parser and sample files previewed on December 18, 2026.',
      },
    },
    more: [],
    free: `<p>Any code or text editor opens subtitle files. In Terminal, two quick checks:</p>
<pre><code>grep -c -- '--&gt;' episode.srt
grep -n -i 'bridge' episode.srt</code></pre>
<p>The first counts the cues, since every cue has one timing line. The second finds a line of dialogue and prints the line number, so you can see the timing just above it.</p>`,
    faq: [
      ['Can Spyglass fix subtitle timing?', '<p>No. Quick Look previews are read-only. Spyglass marks overlapping cues; fix them in a subtitle editor.</p>'],
      ['Does it show the subtitles inside an MKV file?', '<p>Subtitle tracks inside a video appear in the video preview\'s track list with their language, not as a cue list.</p>'],
    ],
    related: ['play-mkv-video-quick-look-mac', 'view-log-files-quick-look-mac', 'quick-look-syntax-highlighting-mac', 'best-quick-look-extensions-mac'],
  },

  {
    slug: 'view-log-files-quick-look-mac',
    name: '.log files',
    title: 'Read .log files in Quick Look, starting from the newest entry',
    description: 'Quick Look shows a .log file from the first line in plain text. Open logs at the end on a Mac, with levels colored and a filter for warnings and errors.',
    h1: 'Read log files on a Mac with the space bar',
    crumb: 'Log files',
    blurb: 'Opens at the newest entry, colors levels and filters to warnings and errors.',
    answer: `<p>Quick Look shows a .log file as plain text from the first line, the wrong end for a log. Console, which comes with macOS, opens .log files, and <code>tail</code> prints the last lines in Terminal. Spyglass opens the log in Quick Look scrolled to the bottom, colors each entry's level and has a filter for warnings and errors.</p>`,
    media: shot('log', 'A server log in Quick Look with errors, warnings and info in color, error entries and their stack traces shaded, and a filter bar with All, Warnings and errors, and Errors'),
    before: `<p>macOS treats .log as plain text, so Space shows the file from the top in a monospaced font with no color. On a log that's been running for a week, the entry you want is at the bottom, and Quick Look gives you no way to jump there except scrolling.</p>`,
    spyglass: {
      html: `<p>The preview opens scrolled to the end. Levels are colored (errors red, warnings orange, info blue), timestamps are dimmed, and a bar on top switches between all entries, warnings and errors, or errors only, with a count for each level. Hide timestamps takes them out of the way, and <kbd>⌘F</kbd> searches. Lines that belong to an entry, like a Java stack trace or a Python traceback under an error, stay with that entry, so the errors filter keeps the whole trace. Terminal color codes are removed.</p>
<p>It recognizes the level word after the timestamp (DEBUG, INFO, WARN, ERROR, CRITICAL and the like), syslog's <code>&lt;27&gt;</code> priority numbers, and a level key in structured logs, <code>"level":"warn"</code> or <code>level=warn</code>. A level word further into the message is treated as part of the message.</p>`,
      table: {
        head: ['Timestamp style', 'Example'],
        rows: [
          ['ISO 8601', '<code>2026-11-30T18:07:01.123Z</code>'],
          ['Common app logs', '<code>2026-11-30 18:07:01,123</code>'],
          ['syslog', '<code>Nov 30 18:07:01</code>'],
          ['Apache and nginx access logs', '<code>[30/Nov/2026:18:07:01 +0000]</code>'],
          ['Android logcat', '<code>11-30 18:07:01.123</code>'],
          ['Unix time', '<code>1764525421.123</code>'],
          ['dmesg', '<code>[   12.345678]</code>'],
        ],
        note: 'From the timestamp formats in Spyglass\'s log reader.',
      },
    },
    more: [
      {
        h: 'Large logs and rotated files',
        html: `<p>For a file over about 2 MB, Spyglass reads the last 2 MB, starting at the first whole line, and a note at the top says how much of the file it shows. It handles files ending in .log. Rotated copies such as <code>app.log.1</code> have a different extension and don't get the log view.</p>`,
      },
    ],
    free: `<p>Console, in Applications, Utilities, is the app .log files open in when you double-click them. In Terminal:</p>
<pre><code>tail -n 50 server.log
tail -f server.log
grep -n -E 'ERROR|WARN' server.log</code></pre>
<p>The first prints the last 50 lines, the second keeps printing new lines as they're written (press Control-C to stop), and the third lists warnings and errors with their line numbers.</p>`,
    faq: [
      ['Can Spyglass open a log file over 2 MB?', '<p>Yes. It shows the last 2 MB or so and says how much of the file it left out.</p>'],
      ['Why aren\'t my log levels colored?', '<p>Spyglass looks for the level near the start of each entry, right after the timestamp, or under a level key in JSON. A log that puts the level somewhere else shows as plain text, still opened at the end.</p>'],
    ],
    related: ['view-csr-p7b-certificate-mac', 'quick-look-json-yaml-mac', 'quick-look-syntax-highlighting-mac', 'preview-srt-subtitle-files-mac'],
  },

  {
    slug: 'view-csr-p7b-certificate-mac',
    name: 'CSR and P7B files',
    title: 'See what is in a CSR or .p7b certificate bundle on a Mac',
    description: 'macOS previews .cer and .pem files but shows only an icon for .csr requests and .p7b bundles. Read them with openssl, or in Quick Look with Spyglass.',
    h1: 'Preview CSR and P7B certificate files on a Mac',
    crumb: 'CSR and P7B files',
    blurb: 'A request\'s names and key, or every certificate in a bundle with its expiry.',
    answer: `<p>macOS previews .pem, .crt, .cer, .der and .p12 files itself, but a certificate signing request (.csr) or a PKCS #7 bundle (.p7b or .p7c) gets only an icon when you press Space. The openssl command in Terminal decodes both for free. Spyglass shows them in Quick Look: a request's subject, key and requested names, and for a bundle, every certificate with its expiry, fingerprints and whether they form a chain.</p>`,
    media: shot('certificate', 'A .p7b bundle in Quick Look: 3 certificates that form a chain, the first valid for 379 more days, with its subject, issuer, dates, alternative names, key, usages and fingerprints'),
    before: `<p>On macOS 27.3, a .cer or .pem certificate opens in Apple's own certificate view, and macOS doesn't pass those types to extensions. A .csr or .p7b shows only a document icon with the name and size. You can't tell which domain a request is for, or when the certificates in a bundle expire.</p>`,
    spyglass: {
      html: `<p>For a .csr, Spyglass shows the subject, the public key (EC P-256 or RSA 2048-bit, say), the signature algorithm and the requested names: DNS names, IP addresses and email addresses. That's the check worth doing before you send a request to a certificate authority. Is the domain spelled right, and are both the www and the bare name there?</p>`,
      media: shot('csr', 'A certificate signing request in Quick Look: subject, EC P-256 public key, SHA-256 with ECDSA signature, and the requested DNS names, IP addresses and email'),
    },
    more: [
      {
        h: 'P7B and P7C bundles',
        html: `<p>For a bundle, the header counts the certificates and says whether they form a chain, matching each certificate's issuer to the next one's subject. Each certificate gets a card: whether it's valid and how many days it has left (or how long ago it expired), subject, issuer, validity dates, alternative names, key, signature algorithm, key usage, extended key usage, whether it's a certificate authority, the serial number, and SHA-256 and SHA-1 fingerprints. Spyglass reads bundles saved as text (PEM) or binary (DER). It uses its own parser, so nothing is added to your keychain.</p>`,
        table: {
          head: ['Extension', 'What it is', 'Space on macOS 27.3'],
          rows: [
            ['.csr', 'Certificate signing request (PKCS #10)', 'Spyglass preview'],
            ['.p7b, .p7c', 'PKCS #7 certificate bundle', 'Spyglass preview'],
            ['.pem, .crt, .cer, .der', 'Certificate', 'Apple\'s certificate view'],
            ['.p12', 'PKCS #12 identity', 'Apple\'s preview'],
          ],
          note: 'Checked by Wodiom with Spyglass 2.2.0 installed on December 18, 2026.',
        },
      },
    ],
    free: `<p>macOS includes <code>openssl</code> (LibreSSL). These worked on macOS 27.3:</p>
<pre><code>openssl req -in request.csr -noout -text
openssl pkcs7 -in bundle.p7b -print_certs -noout
openssl pkcs7 -inform DER -in bundle.p7b -print_certs -noout</code></pre>
<p>The first decodes a request, requested names included. The second prints the subject and issuer of each certificate in a text bundle; use the third when the bundle is binary.</p>`,
    faq: [
      ['Can Spyglass preview a .pem or .crt file?', '<p>No. macOS keeps those types for its own certificate preview and doesn\'t pass them to extensions.</p>'],
      ['Does previewing a bundle add the certificates to my keychain?', '<p>No. Spyglass reads the file with its own parser and doesn\'t touch the keychain.</p>'],
    ],
    related: ['view-log-files-quick-look-mac', 'view-plist-file-mac', 'quick-look-wrong-preview-fix', 'best-quick-look-extensions-mac'],
  },

  {
    slug: 'preview-procreate-sketch-figma-files-mac',
    name: 'Procreate, Sketch and Figma files',
    title: 'Preview Procreate, Sketch and Figma files on a Mac without the app',
    description: 'Quick Look shows a blank placeholder for Procreate, Sketch, Figma, Affinity, Krita and Clip Studio files. See the artwork saved inside them on a Mac.',
    h1: 'Preview Procreate, Sketch, Figma and Affinity files in Finder',
    crumb: 'Procreate, Sketch and Figma files',
    blurb: 'The artwork saved inside Procreate, Sketch, Figma, Affinity, Krita and Clip Studio files.',
    answer: `<p>macOS can't preview Procreate, Sketch, Figma, Affinity, Krita, Clip Studio Paint or OpenRaster files, so Space shows a blank placeholder. Each of these apps saves a flattened preview image inside its files. Spyglass shows that image in Quick Look with the canvas size, layers or pages beside it, and the app doesn't need to be installed.</p>`,
    media: shot('procreate', 'A Procreate file in Quick Look: the flattened artwork, with the document name, 2,048 × 1,536 px, 264 ppi and 4 layers listed beside it'),
    before: `<p>With Spyglass's preview switched off on macOS 27.3, Sketch, Figma and Affinity files each showed an empty placeholder with the name, kind and size. The Figma file did that with the Figma desktop app installed: it adds no Quick Look extension.</p>`,
    spyglass: {
      html: `<p>Spyglass opens the file, takes out the preview image the app saved, and reads a few facts from the document without decoding any layers. So what you see is the image from the last save, at the size the app stored it. Finder's icon view uses the same image as the file's thumbnail.</p>`,
      table: {
        head: ['Format', 'Extensions', 'Preview image inside', 'Details beside it'],
        rows: [
          ['Procreate', '.procreate', '<code>QuickLook/Thumbnail.png</code>', 'Name, canvas size, resolution, layer count'],
          ['Sketch', '.sketch', '<code>previews/preview.png</code>', 'Sketch version, page names, artboard count'],
          ['Figma', '.fig', '<code>thumbnail.png</code>', 'Document name'],
          ['Krita', '.kra', '<code>mergedimage.png</code>', 'Krita version, canvas size, resolution, color model, layers'],
          ['OpenRaster', '.ora', '<code>mergedimage.png</code>', 'Canvas size, resolution, layers'],
          ['Clip Studio Paint', '.clip', 'A PNG in the file\'s internal database', 'Canvas size, resolution, layers'],
          ['Affinity', '.afdesign, .afphoto, .afpub, .af', 'An embedded PNG thumbnail', 'Which Affinity app made it'],
        ],
        note: 'Image paths listed with unzip from sample files, and details from Spyglass 2.2.0 previews of the same files, on December 18, 2026.',
      },
    },
    more: [
      {
        h: 'Limits',
        html: `<p>The preview is only as large as the image the app saved. In our Procreate sample, a 2,048 × 1,536 canvas carried an 800 × 600 preview. Layers aren't shown one by one, only counted. Older Figma .fig files hold no image at all, so there's no artwork to show for them.</p>`,
      },
    ],
    free: `<p>Procreate, Sketch, Figma, Krita and OpenRaster files are zip archives, so you can pull the preview out yourself with the <code>unzip</code> that comes with macOS:</p>
<pre><code>unzip -p painting.procreate QuickLook/Thumbnail.png &gt; painting.png
unzip -p layout.sketch previews/preview.png &gt; layout.png
unzip -p study.kra mergedimage.png &gt; study.png</code></pre>
<p>Open the PNG in Preview. Affinity and Clip Studio files aren't zips, so this doesn't work for them.</p>`,
    faq: [
      ['Do I need Procreate or Sketch installed?', '<p>No. Spyglass reads the file itself, so the app that made it doesn\'t need to be on your Mac.</p>'],
      ['Why is the preview smaller than my canvas?', '<p>It\'s the image the app saved inside the file, and some apps save it smaller than the canvas. The canvas size beside it is the real one.</p>'],
    ],
    related: ['preview-gltf-glb-3d-models-mac', 'preview-cbz-cbr-comics-mac', 'view-zip-contents-without-extracting-mac', 'best-quick-look-extensions-mac'],
  },

  {
    slug: 'preview-epub-quick-look-mac',
    name: 'EPUB books',
    title: 'See an EPUB book\'s title, author and contents in Quick Look',
    description: 'Quick Look shows an EPUB\'s cover but not its title, author or contents. See a book\'s details and table of contents on a Mac without opening Books.',
    h1: 'Preview EPUB books on a Mac with the space bar',
    crumb: 'EPUB books',
    blurb: 'Cover, title, authors, ISBN and the table of contents, without opening Books.',
    answer: `<p>Quick Look shows an EPUB's cover, when the book has one, with the file name and size. It doesn't show the title, author or contents. Books opens EPUB files for reading. Spyglass shows the cover in Quick Look with the title, authors, publisher, date, language, ISBN, description and table of contents, without adding anything to Books.</p>`,
    media: shot('epub', 'An EPUB in Quick Look: the cover, title, author and illustrator, publisher, date and language, ISBN and subjects, a description and the table of contents with parts and chapters'),
    before: `<p>On macOS 27.3, Space on a zipped .epub showed its cover image next to the name, kind and size. A book without a cover image, and an unzipped EPUB folder, got the Books document icon instead. In both cases, the file name is all you learn about the book.</p>`,
    spyglass: {
      html: `<p>Spyglass reads the book's package file and shows the cover, title and authors with their roles (illustrator or translator, when the book says so), then the publisher, publication date and language, the ISBN, subjects, description, and the table of contents with chapters nested under their parts. The bottom line gives the EPUB version. It reads EPUB 2 and EPUB 3, zipped books and unzipped book folders.</p>`,
    },
    more: [
      {
        h: 'Limits',
        html: `<p>Descriptions are cut at 2,000 characters and the contents at 500 entries. A book with DRM is marked Protected, with the scheme's name when Spyglass can tell which one. Font obfuscation, which some publishers use on embedded fonts, doesn't count as DRM. The preview shows the book's details and contents, not its pages.</p>`,
      },
    ],
    free: `<p>Books opens EPUB files: double-click one to read it. An EPUB is a zip, so Terminal can show its metadata without opening anything:</p>
<pre><code>unzip -l book.epub
unzip -p book.epub META-INF/container.xml
unzip -p book.epub OEBPS/content.opf | head -40</code></pre>
<p>The first lists the files, the second names the package file, and the third prints the start of it, where the title, author and ISBN are. Use the path from the second command; <code>OEBPS/content.opf</code> is common but not universal.</p>`,
    faq: [
      ['Does previewing an EPUB add it to Books?', '<p>No. Spyglass only reads the file.</p>'],
      ['Can I read the book in Quick Look?', '<p>No. The preview shows the details and the table of contents, not the chapters. Open the book in Books to read it.</p>'],
    ],
    related: ['preview-cbz-cbr-comics-mac', 'view-zip-contents-without-extracting-mac', 'quick-look-markdown-mac', 'best-quick-look-extensions-mac'],
  },

  {
    slug: 'preview-gltf-glb-3d-models-mac',
    name: 'glTF and GLB models',
    title: 'Preview glTF and GLB 3D models in Quick Look on a Mac',
    description: 'Quick Look says a .gltf or .glb file could not be opened. Rotate and zoom a 3D model on a Mac with the space bar, and see its mesh and texture counts.',
    h1: 'Preview glTF and GLB 3D models with the space bar',
    crumb: 'glTF and GLB models',
    blurb: 'A 3D view you can rotate, plus mesh, triangle and texture counts.',
    answer: `<p>macOS 27.3 knows the glTF types but can't preview them: Space says the document could not be opened. Blender, which is free, imports both. Spyglass shows the model in Quick Look in a 3D view you can rotate, zoom and pan, with a line counting its meshes, triangles, vertices, materials and textures.</p>`,
    media: shot('model', 'A textured cube model in Quick Look, drawn in 3D, under a line reading 1 mesh, 12 triangles, 24 vertices, 1 material, 1 texture, Made with Spyglass sample'),
    before: `<p>macOS names the two types GL Transmission Format, JSON and Binary, so Finder knows what they are. Quick Look still has nothing to draw them with. With Spyglass's preview switched off, both a .gltf and a .glb showed "The document could not be opened" over an empty placeholder.</p>`,
    spyglass: {
      html: `<p>The preview draws the model with its materials and textures, and you can rotate it, zoom in and pan around it. The line above counts meshes, triangles, vertices, materials, textures and animations, and names the tool that exported the file. A .gltf that keeps its geometry in a separate .bin file and its textures as image files loads them from the same folder. Finder's icon view shows the model as the file's thumbnail.</p>`,
    },
    more: [
      {
        h: 'What it can\'t show',
        html: `<p>Some models use compression that needs extra decoders. Spyglass names the reason instead of drawing a broken model.</p>`,
        table: {
          head: ['The model uses', 'In Spyglass'],
          rows: [
            ['glTF 2.0', 'Shown'],
            ['glTF 1.0', 'Can\'t show this model, with the version named'],
            ['Draco mesh compression', 'Can\'t show this model'],
            ['meshopt compression, required', 'Can\'t show this model'],
            ['KTX2 textures, required', 'Can\'t show this model'],
            ['Over 100 MB with its files', 'Too large to preview'],
          ],
          note: 'From Spyglass\'s model renderer.',
        },
      },
    ],
    free: `<p><a href="https://www.blender.org/">Blender</a> is free and imports both formats with File, Import, glTF 2.0. The importer ships inside Blender; we checked version 5.3.1. It's a full 3D editor, so it takes longer to open a model than Quick Look does.</p>`,
    faq: [
      ['Does Spyglass preview USDZ, OBJ or FBX?', '<p>No. Its 3D preview covers glTF and GLB only.</p>'],
      ['Does it download textures from the web?', '<p>No. It loads files from the model\'s own folder. Links to web addresses inside the model aren\'t fetched.</p>'],
    ],
    related: ['preview-procreate-sketch-figma-files-mac', 'preview-epub-quick-look-mac', 'best-quick-look-extensions-mac', 'quick-look-wrong-preview-fix'],
  },
];

function formatPage(f) {
  const sections = [
    { h: `What Quick Look shows for ${f.name}`, html: f.before },
    { h: `${f.name} in Spyglass`, ...f.spyglass },
    ...f.more,
    { h: 'Free ways to look inside', html: f.free },
    { h: 'Price and requirements', html: PRICE },
  ];
  const { name, before, spyglass, more, free, ...page } = f;
  return { ...page, updated: CHECKED, sections };
}

export default {
  dir: '/spyglass/',
  name: 'Spyglass',
  cli: false,
  theme: { canvas: '#0F1413', surface: '#151B1A', elevated: '#1B2221', card: '#212827', ink: '#F2F2F0', body: '#A6AFAC', mute: '#87918E', accent: '#B8945F', onAccent: '#17140F' },
  mark: { src: '/spyglass/assets/spyglass-mark.png', w: 21, h: 21 },
  icon: '/spyglass/assets/spyglass-appicon-dark-320.png',
  og: '/spyglass/assets/spyglass-og-3.jpg?v=2',
  ogAlt: 'See inside any file: a brass spyglass with a rendered Markdown file in its lens',
  primary: { label: 'Download', href: DMG },
  secondary: { label: 'Pricing', href: '/spyglass/#pricing' },
  pitch: 'A Quick Look extension for macOS 14 and later. Press Space on Markdown, code, a notebook, a zip, a SQLite file, an app or a Google Doc and see what is inside. $9 once for all your Macs.',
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
    description: 'How to preview Markdown, code, JSON, zips, SQLite, MKV video, comics, subtitles, logs, EPUBs and 3D models with Quick Look on a Mac, plus plugin fixes.',
    h1: 'Quick Look guides',
    appsHeading: 'Previews by file type',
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
      published: UPDATED,
      updated: REVISED,
      answer: `<p>Choose by the files you actually press Space on. QLMarkdown is a good free pick for Markdown, and Syntax Highlight is a good free pick for source code. BetterZip's Quick Look extension lists RAR and 7z archives without a BetterZip license, and Apparency and Suspicious Package from Mothers Ruin show app signatures and installer scripts. Spyglass is for people who want one extension that covers Markdown, code, JSON, notebooks, archives, SQLite, apps, folders, MKV video, design files and Google Drive files, for $9 once.</p>`,
      sections: [
        {
          h: 'Start with what macOS already previews',
          html: `<p>Quick Look already handles images, PDFs, common audio and video, and most document formats. You don't need anything for those. The gaps are developer and power-user files: Markdown shows as raw text, minified JSON is one long line, and a zip, a SQLite database, an app bundle or an MKV video shows only an icon or a placeholder.</p>
<p>Two things to know before you install anything. First, the old <code>.qlgenerator</code> plugins don't load on macOS 15 Sequoia and later, so any tool you pick has to ship a modern Quick Look extension (an <code>.appex</code> inside the app). The <a href="/spyglass/guides/quick-look-plugins-not-working-sequoia/">Sequoia guide</a> covers what replaced the common old plugins. Second, macOS keeps <code>.txt</code> and <code>.csv</code> for its own preview, so no extension can change how those look.</p>`,
        },
        {
          h: 'The free choice for each file type',
          html: `<p>If one or two file types bother you, a free single-purpose tool is often enough. This is what we'd install for each, and what Spyglass does for the same files.</p>`,
          table: {
            head: ['File type', 'Free choice', 'Spyglass'],
            rows: [
              ['Markdown', '<a href="https://github.com/sbarex/QLMarkdown">QLMarkdown</a> (free, notarized, macOS 12+)', 'GitHub-style rendering with alerts, math, Mermaid and images next to the file'],
              ['Source code', '<a href="https://github.com/sbarex/SourceCodeSyntaxHighlight">Syntax Highlight</a> (free, notarized, macOS 12+)', 'About 190 languages, line numbers, executable shebang scripts, Makefiles'],
              ['JSON, YAML, plists', 'Built-in text preview, or <code>jq</code> and <code>plutil -p</code> in Terminal', 'Minified JSON indented in its original key order; binary plists shown as XML'],
              ['Archives', '<a href="https://macitbetter.com/library/betterzip/docs/quick-look-extension/">BetterZip extension</a> (no license needed; includes RAR and 7z)', 'zip, tar, gz, bz2, xz, 7z, RAR, CAB, ISO and more as a file tree'],
              ['Apps and installers', '<a href="https://mothersruin.com/software/Apparency/">Apparency</a> and <a href="https://mothersruin.com/software/SuspiciousPackage/">Suspicious Package</a>', 'Version, bundle ID, signature and entitlements for .app, .ipa, .pkg, .dmg'],
              ['Jupyter notebooks', 'VS Code, or GitHub for notebooks in a repo', 'Cells, plots, tables, LaTeX and tracebacks, without running anything'],
              ['SQLite', '<code>sqlite3</code> in Terminal (built in)', 'Every table and view with column types and the first 500 rows'],
              ['Folders', 'Column view or the Finder preview pane', 'A Finder-style list with item count and total size'],
              ['MKV, WebM, AVI, FLV', '<a href="https://github.com/Oil3/Mkv-Quicklook">Mkv-Quicklook</a> (.mkv only)', '<a href="/spyglass/guides/play-mkv-video-quick-look-mac/">Plays the video</a> with the decoders in macOS'],
              ['Comics', '<code>tar -tf</code> in Terminal lists the pages', '<a href="/spyglass/guides/preview-cbz-cbr-comics-mac/">Opens on the cover</a>, and the arrow keys turn pages'],
              ['Procreate, Sketch, Figma, Krita', '<code>unzip -p</code> pulls out the saved preview image', '<a href="/spyglass/guides/preview-procreate-sketch-figma-files-mac/">The artwork</a>, with canvas size, layers or pages when the file records them; Affinity and Clip Studio too'],
              ['glTF and GLB models', '<a href="https://www.blender.org/">Blender</a> imports both', '<a href="/spyglass/guides/preview-gltf-glb-3d-models-mac/">A 3D view</a> you can rotate and zoom'],
              ['Google Drive files', 'Double-click to open in the browser', 'A card with title and owner on Pro; the Drive plan renders the document'],
            ],
            note: 'Competitor details checked in December 2026 on each linked project page.',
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
<p>Pro is $9 once for all your Macs. Spyglass asks for the license key the first time you open it and shows no previews without one. The Drive plan is $4 a month and adds rendered Google Docs, Sheets, Slides and Drawings.</p>`,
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
      published: UPDATED,
      updated: REVISED,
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
          html: `<p>Spyglass is an extension, so it works on Sequoia, Tahoe and later, and on macOS 14 Sonoma. One install covers Markdown, about 190 programming languages, JSON, YAML, plists, notebooks, diffs, archives, packages, SQLite, apps, folders, MKV video, comics, design files and Google Drive files.</p>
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
          html: `<p>Check the steps above first. Two Spyglass-specific causes: a format can be switched off in Spyglass Settings (open it from the menu bar icon), and without a license key Spyglass shows a note asking for one instead of the preview. Adding a Pro or Drive license under Plan in Settings fixes that. If none of this helps, email <a href="mailto:support@wodiom.com">support@wodiom.com</a> with the output of the <code>mdls</code> command for the file.</p>`,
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
      answer: `<p>Google Drive for desktop puts a small <code>.gdoc</code>, <code>.gsheet</code> or <code>.gslides</code> file in Finder for each Google document, and Quick Look shows its raw contents: one line of JSON. The free route is to double-click the file, which opens the document in your browser. With Spyglass Pro ($9 once), Space shows a card with the title, the owner and an Open button, and the Drive plan ($4 a month) renders Docs, Sheets, Slides and Drawings right in Quick Look.</p>`,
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
          h: 'With Spyglass Pro: a card you can open',
          html: `<p>Spyglass replaces the JSON with a card: the document's title, which Google app it belongs to, the owner and an Open button. It reads everything from the file itself, so it works offline and needs no Google sign-in. The card covers <code>.gdoc</code>, <code>.gsheet</code>, <code>.gslides</code>, <code>.gdraw</code>, <code>.gform</code> and <code>.gsite</code>, plus the <code>.webloc</code> bookmarks some Drive clients write. It comes with Pro and with the Drive plan.</p>`,
          media: { src: '/spyglass/assets/drive/card.webp', w: 1200, h: 953, alt: 'The Spyglass card for a Google Doc: its title, Google Docs, the owner and an Open in Google Docs button' },
        },
        {
          h: 'Drive plan: the document itself',
          html: `<p>On the Drive plan, Spyglass fetches Docs, Sheets, Slides and Drawings from your Drive with read-only access and draws them in Quick Look. The first page also becomes the file's thumbnail in Finder, so icon view shows real covers instead of identical blue icons. Google can't export Forms and Sites, so those keep the card.</p>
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
          html: `<p>Format previews and the card never go online. The Drive plan asks Google for your own documents with read-only access and keeps the sign-in token in your Keychain. Apart from that, Spyglass only checks your license key with Polar and looks for updates on GitHub. There's no Spyglass server.</p>`,
        },
        {
          h: 'Cost',
          html: `<p>The card comes with Pro, which is $9 once. The Drive plan is $4 a month, and you can cancel any time from your Polar purchases page. It includes everything in Pro, so every other format preview is unlocked too. If you cancel, Spyglass needs a Pro license once the paid period ends, and Drive files go back to the card. People who bought Spyglass 1.0 get the Drive plan free.</p>`,
        },
      ],
      faq: [
        ['Does the Drive plan need an internet connection?', '<p>Yes, to fetch the document from Google. The card doesn\'t: it works offline.</p>'],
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
<p>On a Mac, Spyglass turns that into a readable card in Quick Look: title, Google app, owner and an Open button. The card comes with Pro and works offline. With the Drive plan, Spyglass fetches the document itself when you're online and draws it in Quick Look. More on that in <a href="/spyglass/guides/google-docs-quick-look-mac/">previewing Google Docs in Finder</a>.</p>`,
          media: { src: '/spyglass/assets/drive/card.webp', w: 1200, h: 953, alt: 'The Spyglass card for a .gdoc file: the title, Google Docs, the owner and an Open in Google Docs button' },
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
      published: UPDATED,
      updated: REVISED,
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
          html: `<p>Spyglass handles <code>.md</code>, <code>.markdown</code> and <code>.mdx</code>, plus R Markdown (<code>.rmd</code>), Quarto (<code>.qmd</code>) and TextBundle. A <code>.mermaid</code> file shows as its diagram. A file like this:</p>
<pre><code>&gt; [!WARNING]
&gt; Run the migration before deploying.

- [x] Write the schema
- [ ] Backfill old rows

The distance is $d = r\\theta$.

\`\`\`mermaid
graph LR
  App --&gt; API --&gt; DB
\`\`\`</code></pre>
<p>comes out as a yellow warning callout, a checklist with real checkboxes, typeset math and a drawn flowchart. Tables, footnotes and syntax-highlighted code blocks work too, and the preview follows your Mac's light or dark appearance unless you pin one in Settings. <kbd>⌘F</kbd> searches the preview, and each code block has a copy button.</p>`,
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
<li>Markdown plus code, JSON, notebooks, zips or Google Drive files from one extension: Spyglass, for $9 once.</li>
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
      published: UPDATED,
      updated: REVISED,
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
          html: `<p>Spyglass uses highlight.js for about 190 languages, from Swift, Python, TypeScript, Go and Rust to SQL, Lua and AppleScript, with line numbers down the side. Settings has a code font size slider and a theme setting (light, dark or match the system), which is useful on a big external display where the default size feels small. <kbd>⌘F</kbd> searches the file, and a button in the top corner copies all of it.</p>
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
          html: `<p>Spyglass is $9 once for all your Macs. Both Spyglass and Syntax Highlight claim source code types, and macOS uses one extension per type, so keep one of them switched on for code. Plain text files with no extension at all (a <code>LICENSE</code>, say) are a separate problem that neither solves; QLStephenSwift is the free fix, as the <a href="/spyglass/guides/quick-look-plugins-not-working-sequoia/">Sequoia guide</a> explains.</p>`,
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
      published: UPDATED,
      updated: REVISED,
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
          html: `<p>Press Space on a <code>.json</code> file and minified JSON comes out indented, highlighted and line-numbered, with keys in the order the file stores them. Because the preview redraws when the file is saved, you can leave it open while a script rewrites the file and watch the result change. Click a key to copy its path, such as <code>.items[2].name</code>, which you can paste straight into <code>jq</code>.</p>`,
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
          html: `<p>If you used QuickLookJSON or a similar <code>.qlgenerator</code>, it stopped working on macOS 15 Sequoia, and Homebrew disabled the <code>quicklook-json</code> cask on December 23, 2025. Spyglass is a modern extension, so it runs on Sonoma, Sequoia, Tahoe and later. It's $9 once for all your Macs.</p>`,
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
      description: 'List the files in a zip, 7z, RAR, tar.gz or ISO on a Mac without extracting it, with built-in Terminal commands or a file tree in Quick Look.',
      h1: 'View zip, tar and ISO contents without extracting on a Mac',
      crumb: 'Look inside a zip',
      published: UPDATED,
      updated: REVISED,
      answer: `<p>Without an extension, Quick Look shows a zip as an icon with its name and size. Terminal can list the contents for free: <code>unzip -l file.zip</code> for zips and <code>tar -tvf file.tar.gz</code> for tarballs, and the macOS <code>tar</code> lists 7z, RAR and ISO files too. Spyglass shows the file tree in Quick Look, with sizes and dates, for zip, tar, gz, bz2, xz, 7z, RAR, CAB and ISO files and packages like <code>.jar</code> and <code>.whl</code>.</p>`,
      media: shot('archive', 'The file tree inside a zip archive in Quick Look, with sizes and dates, listed without extracting it'),
      sections: [
        {
          h: 'Built-in Terminal commands',
          html: `<pre><code>unzip -l download.zip
zipinfo download.zip
tar -tvf release.tar.gz
tar -tvf installer.iso
tar -tvf photos.7z
gzip -l backup.sql.gz</code></pre>
<p><code>unzip -l</code> prints each file with its size and date. <code>zipinfo</code> adds permissions and compression. The macOS <code>tar</code> is bsdtar, which reads gzip, bzip2 and xz tarballs, ISO 9660 images, and 7z, RAR and CAB archives, so the same command covers all of them. A single <code>.gz</code> file that isn't a tarball holds just one file; <code>gzip -l</code> shows its name and uncompressed size.</p>`,
        },
        {
          h: 'Disk images',
          html: `<p>For an <code>.iso</code> or <code>.dmg</code>, you can also mount it read-only and browse it in Finder:</p>
<pre><code>hdiutil attach -readonly installer.iso</code></pre>
<p>Eject it from the Finder sidebar when you're done. Mounting is heavier than listing, and more than you need when you only want to see what's inside.</p>`,
        },
        {
          h: 'A file tree in Quick Look',
          html: `<p>With Spyglass, press Space on an archive and you get the folders and files inside it as a tree, with each file's size and date. Nothing is extracted to disk. It reads <code>.zip</code>, <code>.tar</code>, <code>.gz</code>, <code>.bz2</code>, <code>.xz</code>, <code>.7z</code>, <code>.rar</code>, <code>.cab</code> and <code>.iso</code>, and marks encrypted zip entries with a lock (zip encryption hides the contents, not the file names).</p>
<p>That's the fast way to answer the usual questions: did the download include the README, is this a folder or a pile of loose files, how big will it be once unpacked, is there an <code>.app</code> or a script inside that I didn't expect.</p>`,
        },
        {
          h: 'Packages are archives too',
          html: `<p>Many package formats are zips with a manifest. Spyglass lists the files inside Java <code>.jar</code>, Android <code>.apk</code>, Python <code>.whl</code>, NuGet <code>.nupkg</code>, VS Code <code>.vsix</code>, Firefox <code>.xpi</code> and Chrome <code>.crx</code> files, and puts the package name and version on top. That tells you which version of a wheel you downloaded without installing it or reading its file name closely.</p>
<p>Linux <code>.deb</code> and <code>.rpm</code> packages work too, except that a <code>.deb</code> compressed with Zstandard doesn't list its files.</p>`,
          media: shot('package', 'A Java .jar in Quick Look with its manifest details, including title and version, above the folders inside it'),
        },
        {
          h: 'RAR, 7z and other formats',
          html: `<p>Spyglass lists RAR, 7z, CAB, LHA, cpio and xar archives in the same tree as a zip. If a RAR or 7z was saved with its file list encrypted, nothing can show the names without the password, and Spyglass says so.</p>
<p><a href="https://macitbetter.com/library/betterzip/docs/quick-look-extension/">BetterZip's Quick Look extension</a> also reads RAR and 7z, along with many older formats, and works without a BetterZip license. If archives are all you want to preview, it's the free choice. Keep only one of the two switched on, since macOS uses one extension per file type.</p>
<p>For apps and installers, see what Spyglass shows for <code>.app</code>, <code>.pkg</code> and <code>.dmg</code> on the <a href="/spyglass/">Spyglass page</a>. Folders get a similar list, covered in the <a href="/spyglass/guides/quick-look-folder-contents-mac/">folder guide</a>.</p>`,
        },
      ],
      faq: [
        ['Does previewing a zip extract it?', '<p>No. Spyglass reads the archive\'s table of contents and shows it. Nothing is written to disk, and nothing inside runs.</p>'],
        ['Can I see inside a password-protected zip?', '<p>Usually you can see the file names, since standard zip encryption only covers file contents. Spyglass marks encrypted entries with a lock.</p>'],
        ['How do I list a .7z file on a Mac?', '<p>Run <code>tar -tf file.7z</code> in Terminal. The <code>tar</code> that comes with macOS reads 7z; we checked it on macOS 27.3. In Quick Look, Spyglass and BetterZip\'s extension both show the list.</p>'],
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
<p>Spyglass is $9 once, and the same install covers Python scripts, CSV-like TSV data, JSON and the zips notebooks often arrive in.</p>`,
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
<p>Folder previews are part of Pro, which is $9 once. If you don't need more than the count and size, the built-in preview already gives you those.</p>`,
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
          html: `<p>To run queries, edit rows, or export to CSV, use a full app. <a href="https://sqlitebrowser.org/">DB Browser for SQLite</a> is free and open source. Quick Look is for looking; Spyglass is $9 once, and the same install covers JSON Lines and TSV exports as sortable tables.</p>`,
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

  apps: FORMATS.map(formatPage),

  vs: [
    // 14
    {
      slug: 'peek',
      title: 'Spyglass vs Peek: two Quick Look extensions compared',
      description: 'Peek is a $7.99 Quick Look extension for Markdown and code with search and themes. Spyglass adds archives, SQLite, notebooks, apps and Google Drive files.',
      h1: 'Spyglass vs Peek',
      crumb: 'Spyglass vs Peek',
      published: UPDATED,
      updated: REVISED,
      answer: `<p>Peek is a $7.99 Mac App Store extension focused on text: Markdown and source code with search, jump to line and over 70 themes. Its latest listed version, 2.6.4, is from April 2022. Spyglass covers the files Peek doesn't list, such as archives, SQLite, notebooks, apps, folders and Google Drive files, for $9 once. For Markdown and code alone, Peek is cheaper and has more reading tools.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>Facts for Peek come from its App Store listing and website.</p>`,
          table: {
            head: ['', 'Peek', 'Spyglass'],
            rows: [
              ['Price', '$7.99 once, Mac App Store', '$9 once; Drive plan $4/month'],
              ['Requires', 'macOS 10.15 or later', 'macOS 14 or later'],
              ['Last release', '2.6.4, April 2, 2022', 'December 13, 2026'],
              ['Markdown', 'GitHub-style, table of contents, MathJax, Mermaid, TextBundle', 'GitHub-style, table of contents, alerts, math, Mermaid, TextBundle, images next to the file'],
              ['Code', '191 highlight.js or 273 Prism languages', 'About 190 languages, executable shebang scripts, Makefiles'],
              ['Search in the preview', 'Yes', 'Yes'],
              ['Jump to line', 'Yes', 'No'],
              ['Themes', 'Over 70, plus custom CSS', 'Light, dark or match system; code font size'],
              ['XML files', 'Listed as not supported', 'Highlighted; binary plists shown as XML'],
              ['Archives and packages', 'Not listed', 'zip, tar, gz, bz2, xz, 7z, RAR, ISO; .jar, .apk, .whl and more'],
              ['Notebooks, SQLite, folders', 'Not listed', 'Yes'],
              ['Apps and binaries', 'Not listed', 'Version, signature, entitlements, architectures'],
              ['MKV video, comics, design files, 3D models', 'Not listed', 'Yes'],
              ['Google Drive files', 'Not listed', 'A card on Pro; rendered documents on the Drive plan'],
              ['Sharing', 'Family Sharing', 'One license covers all your Macs'],
            ],
            note: 'Peek checked December 1, 2026 on the <a href="https://apps.apple.com/us/app/peek-a-quick-look-extension/id1554235898">Peek App Store listing</a> and <a href="https://www.bigzlabs.com/peek.html">bigzlabs.com/peek</a>. Spyglass checked December 22, 2026.',
          },
        },
        {
          h: 'Where Peek is the better pick',
          html: `<p>If you mostly read Markdown and source code in Quick Look, Peek has tools Spyglass doesn't. You can jump to a line, and it remembers where you scrolled, so a long file opens where you left it. It has over 70 light and dark themes and accepts your own CSS. It also previews PostScript, can make PDFs searchable through its .ePDF trick, and supports force-click Look Up.</p>
<p>It costs about $4 less, comes from the App Store (so it installs and updates there and works with Family Sharing), and runs on macOS versions back to 10.15 Catalina. If you're on an older Mac, Spyglass isn't an option: it needs macOS 14.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is for the files that aren't text. Press Space on a zip and you get its file tree; on a <code>.whl</code> or <code>.jar</code>, the package name and version; on a SQLite database, its tables and first 500 rows; on a notebook, the cells with their plots; on an app, its signature and entitlements; on a folder, a list with its total size; on an MKV, the video. Peek's listing doesn't mention any of those.</p>
<p>It also handles Google Drive for desktop files, which Quick Look otherwise shows as JSON. And Peek's listing says it can't preview XML; Spyglass highlights XML and shows binary plists as XML.</p>
<p>Spyglass had a release in December 2026. Peek's listing shows no update since April 2022. That doesn't mean Peek is broken, but you're buying an app whose last listed release is four years old.</p>`,
        },
        {
          h: 'Running both',
          html: `<p>Both claim Markdown and many code types, and macOS uses one extension per file type. With both installed, one silently wins for those files. System Settings switches whole extensions, not single types, so you can't give Markdown to Peek and zips to Spyglass. Pick one, or turn the other off in System Settings, General, Login Items &amp; Extensions, Quick Look.</p>`,
        },
      ],
      faq: [
        ['Is Peek still updated?', '<p>Its App Store listing shows version 2.6.4 from April 2, 2022 as the latest release, as of December 1, 2026.</p>'],
        ['Can I try Spyglass before paying?', '<p>No. Spyglass asks for a license key the first time you open it and shows no previews without one. Pro is $9 once for all your Macs.</p>'],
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
      published: UPDATED,
      updated: REVISED,
      answer: `<p>This compares chamburr's Glance, the free, MIT-licensed all-in-one Quick Look app on GitHub, not glance.md, which is a different Markdown app. Glance previews code, Markdown, zip, tar and 7z archives, notebooks and TSV files. It isn't notarized, and Homebrew disabled its official cask on September 1, 2026 because it fails the Gatekeeper check. Spyglass is notarized, covers all of those, loads local images in Markdown, and adds SQLite, apps, folders, MKV video, design files and Google Drive files for $9 once.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>Glance facts are from its GitHub README and Homebrew's cask data.</p>`,
          table: {
            head: ['', 'Glance (chamburr)', 'Spyglass'],
            rows: [
              ['Price', 'Free, MIT license', '$9 once'],
              ['Notarized by Apple', 'No; the README has you remove the quarantine flag', 'Yes, signed with a Developer ID'],
              ['Homebrew', 'Official cask disabled September 1, 2026; install from <code>chamburr/tap/glance</code>', '<code>brew install --cask magicelk235/magicelklabs/spyglass</code>'],
              ['Last release', '1.5.4', 'December 13, 2026'],
              ['Markdown', 'goldmark, including .Rmd and .qmd; local images not loaded', 'GitHub-style with alerts, math, Mermaid, including .rmd and .qmd; images next to the file shown'],
              ['Code', 'Chroma highlighting', 'About 190 languages, executable shebang scripts, Makefiles'],
              ['Archives', '.7z, .tar, .tar.gz, .zip', '.7z, .rar, .zip, .tar, .gz, .bz2, .xz, .cab, .iso'],
              ['Notebooks', 'Yes', 'Yes, with plots, LaTeX and colored tracebacks'],
              ['Tables', '.tsv, .tab', '.tsv, .jsonl, .ndjson, sortable, first 10,000 rows'],
              ['Plists and XML', 'README says macOS doesn\'t allow them', 'Yes; binary plists shown as XML'],
              ['SQLite, apps, binaries, folders, torrents, Google Drive', 'No', 'Yes'],
              ['MKV video, comics, design files, 3D models', 'No', 'Yes'],
            ],
            note: 'Glance checked December 1, 2026 on <a href="https://github.com/chamburr/glance">github.com/chamburr/glance</a> and <a href="https://formulae.brew.sh/api/cask/glance-chamburr.json">formulae.brew.sh</a>. Spyglass checked December 22, 2026.',
          },
        },
        {
          h: 'Which Glance?',
          html: `<p>Two Mac apps share the name. This page is about the open-source Quick Look plugin, originally by Samuel Meuli and now maintained as a fork by chamburr, which previews many file types. glance.md is a separate Markdown app. If you installed Glance with Homebrew as <code>glance-chamburr</code>, it's the one compared here.</p>`,
        },
        {
          h: 'Where Glance is the better pick',
          html: `<p>Glance is free and its source is MIT-licensed, so you can read it, change it and add formats yourself; the README explains how to add a file type. It covers the common developer files: code, Markdown, R Markdown, Quarto, notebooks, TSV, and zip, tar and 7z archives. If you're comfortable removing the quarantine flag and it does what you need on your Mac, there's no reason to pay for a replacement.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is notarized, so it installs like any other downloaded app, and its Homebrew cask is live. Glance's README notes that Markdown images on your disk aren't loaded; Spyglass shows images that sit next to the file. Spyglass also covers file types outside Glance's list: SQLite databases, app bundles and installers, Mach-O binaries, folders, packages like <code>.whl</code> and <code>.jar</code>, JSON Lines, MKV video, comics, design files, and Google Drive for desktop files. It had a release in December 2026.</p>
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
          html: `<p>Both claim Markdown, code, zips and notebooks, and macOS uses one extension per file type. Uninstall Glance or turn its extension off in System Settings, General, Login Items &amp; Extensions, Quick Look, then open Spyglass once and paste your license key. Your 7z, R Markdown and Quarto files keep their previews, because Spyglass reads those too.</p>`,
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
      description: 'QLMarkdown is a free, notarized Markdown extension for Quick Look. When it is the right choice, and when Spyglass is worth $9 for code, JSON, zips and more.',
      h1: 'Spyglass vs QLMarkdown',
      crumb: 'Spyglass vs QLMarkdown',
      published: UPDATED,
      updated: REVISED,
      answer: `<p>If Markdown is all you want in Quick Look, use QLMarkdown. It's free, notarized, actively maintained and more configurable than Spyglass for Markdown. Spyglass makes sense when you also want code, JSON, notebooks, archives, SQLite, apps and Google Drive files from one extension, for $9 once.</p>`,
      sections: [
        {
          h: 'Side by side',
          html: `<p>QLMarkdown facts are from its GitHub README and Homebrew's cask data.</p>`,
          table: {
            head: ['', 'QLMarkdown', 'Spyglass'],
            rows: [
              ['Price', 'Free, GPL-3.0', '$9 once'],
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
              ['Other Markdown-like files', '.rmd, .qmd, .mdx, .mdc, .apib, .mermaid, TextBundle', '.rmd, .qmd, .mdx, .mermaid, TextBundle'],
              ['Other formats', 'None', 'Code, JSON, plists, notebooks, diffs, archives, SQLite, apps, folders, MKV video, comics, design files, 3D models, Google Drive'],
            ],
            note: 'QLMarkdown checked December 1, 2026 on <a href="https://github.com/sbarex/QLMarkdown">github.com/sbarex/QLMarkdown</a> and <a href="https://formulae.brew.sh/api/cask/qlmarkdown.json">formulae.brew.sh</a>. Spyglass checked December 22, 2026.',
          },
        },
        {
          h: 'Where QLMarkdown is the better pick',
          html: `<p>For Markdown alone it does more, and it's free. You can pick a theme or write your own CSS, set the base font size, and turn individual extensions on and off. It renders emoji shortcodes, <code>[[wikilinks]]</code> and hashtags, which matters if your notes come from Obsidian or a similar app. It previews API Blueprint files, which Spyglass doesn't, and it has a command line tool that converts Markdown to HTML with the same settings.</p>
<p>It's also the safer bet on an older Mac: it runs on macOS 12, and Spyglass needs 14.</p>`,
        },
        {
          h: 'Where Spyglass is the better pick',
          html: `<p>Spyglass is worth it when Markdown is one of many file types you press Space on. The same install highlights source code in about 190 languages, formats minified JSON, shows binary plists as XML, renders notebooks with their plots, colors diffs with a tab per file, lists what's inside zips and packages, shows SQLite tables, app signatures and folder sizes, plays MKV video, and turns Google Drive <code>.gdoc</code> files into readable cards.</p>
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
        ['Does Spyglass support wikilinks?', '<p>No. Spyglass renders GitHub-style Markdown, and <code>[[wikilinks]]</code> stay as typed. QLMarkdown supports them.</p>'],
        ['Is QLMarkdown safe to install?', '<p>Its precompiled app is signed and notarized, according to its README, and the source is on GitHub under GPL-3.0.</p>'],
      ],
      related: ['quick-look-markdown-mac', 'peek', 'glance', 'best-quick-look-extensions-mac'],
    },
  ],
};
