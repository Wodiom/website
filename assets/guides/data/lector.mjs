// Lector guides and comparison pages. Facts come from the Lector README and
// /lector/index.html (version 1.1.0); competitor facts were checked on their own
// sites on December 1, 2026. Build with: node assets/guides/build.mjs

const UPDATED = '2026-12-01';

export default {
  dir: '/lector/',
  name: 'Lector',
  cli: false,
  theme: { canvas: '#0C0808', surface: '#140E0D', elevated: '#1C1413', card: '#231917', ink: '#F8EAD2', body: '#B9A9A2', mute: '#908079', accent: '#E58A82', onAccent: '#1A0B0A' },
  mark: { src: '/lector/assets/lector-mark.png', w: 23, h: 28 },
  icon: '/lector/assets/lector-appicon-dark-320.png',
  og: '/lector/assets/lector-og.jpg',
  ogAlt: "Japanese Wikipedia on a Mac, with Lector's English translation painted over the article",
  primary: { label: 'Download', href: 'https://github.com/magicelk235/Lector/releases/latest/download/Lector.dmg' },
  secondary: { label: 'Pricing', href: '/lector/#pricing' },
  pitch: "A menu-bar app that copies any text on your Mac's screen, or paints a translation over it in place. Free for 100 grabs and 10 translations a month.",
  footerLinks: [
    ['Guides', '/lector/guides/'],
    ['Privacy', '/lector/privacy.html'],
    ['Terms', '/lector/terms.html'],
    ['Security', '/lector/security.html'],
    ['License', '/lector/license.html'],
    ['Contact', 'mailto:support@wodiom.com'],
    ['Source', 'https://github.com/magicelk235/Lector'],
  ],

  hub: {
    title: 'Lector guides: reading and translating your screen',
    description: 'Guides for copying and translating text on a Mac: images, paused videos, games, Live Text languages, Hebrew OCR, and how Lector compares with TextSniper.',
    h1: 'Guides for reading text off your Mac screen',
    intro: "How to copy text you can't select, translate an app or a game in another language, and read scripts that macOS skips. Each guide starts with what your Mac already does for free.",
  },

  guides: [
    // ───────────────────────────── G1
    {
      slug: 'copy-text-from-image-mac',
      title: 'How to Copy Text From an Image on a Mac',
      description: "Copy text out of a screenshot, photo or any part of your Mac's screen. Start with Live Text in Preview and Photos, then what to do when it can't reach the text.",
      h1: 'How to copy text from an image or a screenshot on a Mac',
      crumb: 'Copy text from an image',
      updated: UPDATED,
      answer: `<p>If the image is open in Preview, Photos or Safari, macOS already does it: hold the pointer over the text, drag to select it, then press <kbd>⌘C</kbd>. That's Live Text. For text it can't reach, such as a button, a game menu or a window that won't let you select anything, take a screenshot and open it in Preview, or use a screen OCR app like Lector, which copies from any part of the screen with one shortcut.</p>`,
      media: { src: '/lector/assets/lector-grab-poster.webp', video: '/lector/assets/lector-grab.mp4', w: 1555, h: 1080, alt: 'A scanned cookbook page on a Mac. Lector lights up its words and copies the ones dragged across.', caption: 'Lector on a scanned cookbook page: press ⌘⇧2, drag over the text, pick the words you want.' },
      sections: [
        {
          h: 'Copy text from an image with Live Text',
          html: `<p>Live Text is part of macOS and costs nothing. Apple documents it in <a href="https://support.apple.com/guide/photos/live-text-interact-a-photo-pht6bc6bd5f5/mac">Photos</a>, <a href="https://support.apple.com/guide/preview/interact-with-text-in-a-photo-prvw625a5b2c/mac">Preview</a> and <a href="https://support.apple.com/guide/safari/interact-with-text-in-a-picture-ibrw20183ad7/mac">Safari</a>, and it also works in Quick Look.</p>
<ol>
<li>Open the image in one of those apps. For a file in Finder, select it and press Space to open Quick Look.</li>
<li>Move the pointer over the text.</li>
<li>Drag across the words you want.</li>
<li>Press <kbd>⌘C</kbd>, or Control-click the selection and choose Copy Text (Copy in Safari).</li>
</ol>
<p>The same Control-click menu offers Look Up and Translate, and phone numbers, addresses and links become clickable. Live Text reads only the languages on Apple's list, which leaves out Arabic, Hebrew, Greek and Hindi among others. The <a href="/lector/guides/live-text-languages/">Live Text languages guide</a> has the full list.</p>`,
        },
        {
          h: "When the text isn't in an image file",
          html: `<p>Plenty of text on a Mac is drawn on screen without being selectable: labels in a settings window, an error dialog, a slide in a screen share, a photo inside an app that doesn't support Live Text. The free workaround is to turn it into an image first.</p>
<ol>
<li>Press <kbd>⌘⇧4</kbd> and drag a box around the text. macOS saves a screenshot to the Desktop.</li>
<li>Open the screenshot in Preview.</li>
<li>Select the text with Live Text and copy it.</li>
<li>Delete the screenshot when you're done, or your Desktop fills up with them.</li>
</ol>
<p>This works, but it's four steps and a file for every snippet. If you do it a few times a week, a screen OCR app saves the round trip.</p>`,
        },
        {
          h: 'Copy from any part of the screen with one shortcut',
          html: `<p>Lector sits in the menu bar. Press <kbd>⌘⇧2</kbd> and you get the same crosshair as <kbd>⌘⇧4</kbd>. Drag a box around the text, or press Space and click a window to take the whole window.</p>
<ul>
<li>A single line goes straight to the clipboard. Paste it and you're done.</li>
<li>With more than one line, the words light up. Drag across the ones you want and press <kbd>⌘C</kbd>. <kbd>⌘A</kbd> selects everything, and a double-click picks a whole line.</li>
<li>Lines that wrap are copied as one paragraph, so you don't paste a column of broken lines into your notes.</li>
<li><kbd>Esc</kbd> or a click outside cancels.</li>
</ul>
<p>Picking words out of a capture is the part that saves the most time. You can drag over a whole receipt and copy only the order number, instead of pasting everything and deleting what you didn't want. If the text is in another language, press <kbd>Tab</kbd> and Lector translates what you grabbed in place, without capturing it again.</p>
<p>Nothing is saved. Lector captures only when you press a shortcut, using macOS's own screenshot tool, and the capture goes to a private temporary file that it reads and deletes straight away. The free plan covers 100 grabs a month.</p>`,
        },
        {
          h: 'Other apps that do this',
          html: `<p>Several Mac apps copy text off the screen, and the right one depends on what else you need.</p>
<ul>
<li><a href="https://textsniper.app/">TextSniper</a> is the long-running paid option ($7.99 for one Mac on its site). It also reads QR codes and barcodes and can speak text aloud. See <a href="/lector/vs/textsniper/">Lector vs TextSniper</a>.</li>
<li><a href="https://sindresorhus.com/text-lens">Text Lens</a> ($6, macOS 26 or later) can read an image file or the clipboard, and keeps tables as tab-separated text.</li>
<li>CleanShot X includes text recognition as one feature of a larger screenshot and recording app.</li>
</ul>
<p>These all use Apple's text recognizer, so they read the same languages Live Text does. Lector adds a bundled Tesseract for the scripts Apple skips, and translation drawn over the original. It only reads what's on screen, though: it doesn't open image files or read QR codes. If you're unsure whether you need an app at all, <a href="/lector/vs/live-text/">Live Text vs Lector</a> covers where the built-in tool is enough.</p>`,
        },
        {
          h: 'If the copied text comes out wrong',
          html: `<p>OCR reads pixels, so bigger and sharper text reads better. Zoom the page or the image before you capture, and capture only the area you need, so a nearby logo or a sidebar doesn't end up in the result. Handwriting and vertical Japanese don't read reliably in Lector, and heavily stylized fonts sometimes come out wrong. For those, retyping a short phrase is often faster than fixing a bad reading.</p>`,
        },
      ],
      faq: [
        ['Can I copy text from a screenshot without saving the screenshot?', '<p>Not with the built-in tools: Live Text needs an image open in an app. Lector reads the capture from a temporary file and deletes it straight away, so nothing lands on your Desktop.</p>'],
        ['Why does Lector ask for Screen Recording?', "<p>Reading text off the screen needs that permission. macOS asks you to relaunch the app after you allow it. Lector doesn't need Accessibility.</p>"],
        ['Does it work on Intel Macs?', '<p>Lector needs macOS 15 or later and runs on Apple Silicon and Intel Macs.</p>'],
        ['What counts as a grab on the free plan?', '<p>A grab counts once text is found, so an empty capture doesn\'t use one. The free plan has 100 a month, and the count starts over on the 1st.</p>'],
      ],
      related: ['copy-text-from-video-mac', 'translate-text-on-screen-mac', 'live-text-languages'],
    },

    // ───────────────────────────── G2
    {
      slug: 'copy-text-from-video-mac',
      title: 'Copy Text From a Paused Video on Mac (YouTube Too)',
      description: 'Pause the frame, then copy the slide, the code or the subtitle. Live Text in QuickTime Player and Safari, and what works for YouTube in Chrome or other players.',
      h1: 'How to copy text from a video on a Mac',
      crumb: 'Copy text from a video',
      updated: UPDATED,
      answer: `<p>Pause on the frame that shows the text. In Apple's own apps, such as QuickTime Player and Safari, Live Text lets you drag across text in a paused frame and copy it (macOS Ventura or later). Many other players and browsers don't support Live Text, so there you take a screenshot of the frame and copy from it in Preview, or press <kbd>⌘⇧2</kbd> in a screen OCR app like Lector, which reads whatever the window shows.</p>`,
      sections: [
        {
          h: 'Live Text on a paused frame',
          html: `<p>Apple <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">added paused video frames to Live Text in macOS Ventura</a>. In a player that supports it:</p>
<ol>
<li>Pause where the text is on screen. If the player has a full-screen mode, use it first: larger text reads more accurately.</li>
<li>Move the pointer over the text and drag to select it.</li>
<li>Press <kbd>⌘C</kbd>, or Control-click for Copy, Look Up and Translate.</li>
</ol>
<p>Pick the frame carefully. Slides that animate in, a lower-third that's still fading, or motion blur on a fast pan all give worse results than a frame where the text has settled.</p>`,
        },
        {
          h: 'YouTube in Chrome, VLC, and video calls',
          html: `<p>Live Text only works where the app supports it. A YouTube video in Chrome, a file in a third-party player, or a slide someone is sharing on a call may give you nothing to select. The free route is a screenshot:</p>
<ol>
<li>Pause the video and make it full screen.</li>
<li>Press <kbd>⌘⇧4</kbd> and drag over the slide or the caption.</li>
<li>Open the screenshot from the Desktop in Preview, select the text and copy it.</li>
</ol>
<p>A video call won't wait for you to pause, so capture as soon as the slide appears. For a recorded talk, YouTube often has a transcript: open the description and look for Show transcript. That gets you the spoken words, but not what's written on the slides.</p>`,
        },
        {
          h: 'Copy from any player with Lector',
          html: `<p>Lector reads the screen, so it doesn't matter which app is playing the video. Pause, press <kbd>⌘⇧2</kbd>, and drag a box around the text.</p>
<p>A few cases where that helps:</p>
<ul>
<li><strong>A reference on a lecture slide.</strong> Drag over the whole slide. The words light up, and you drag across just the citation and press <kbd>⌘C</kbd>.</li>
<li><strong>A link in a lower-third.</strong> If you capture only that one line, it goes straight to the clipboard with no extra step.</li>
<li><strong>A paragraph on a slide that wraps across four lines.</strong> Lector joins wrapped lines into one paragraph, so it pastes as a sentence instead of four fragments.</li>
<li><strong>A subtitle in a language you don't read.</strong> Press <kbd>⌘⇧1</kbd> instead, and the translation is drawn over the subtitle at the same size. <kbd>Space</kbd> flips back to the original. Or grab with <kbd>⌘⇧2</kbd> first and press <kbd>Tab</kbd> to translate what you grabbed.</li>
</ul>
<p>For terminal commands or code in a tutorial, capture one line at a time. Code reads less reliably than prose with any OCR tool, so check the result before you run it.</p>`,
        },
        {
          h: "Video that won't capture",
          html: `<p>Some streaming services block screen capture, and macOS then records a black frame where the video was. When that happens no screen-reading app can see the text, Lector included, because there's nothing in the capture to read. If <kbd>⌘⇧4</kbd> gives you a black rectangle, that's the reason.</p>
<p>Fast subtitles are the other problem. Lector reads one frame per shortcut, so pause on each line you want. Pausing is also the reliable way to keep a subtitle on screen long enough to read its translation.</p>`,
        },
      ],
      faq: [
        ['Can I copy text from a YouTube video without pausing?', '<p>You can capture a playing video, but text that\'s moving or fading reads badly. Pausing on a clear frame gives a much better result with any tool.</p>'],
        ['Does Live Text work on videos in Chrome?', "<p>Apple documents Live Text in its own apps. If a paused frame in Chrome has nothing to select, use a screenshot or a screen OCR app instead.</p>"],
        ['How many grabs does a video session use in Lector?', "<p>One per capture that finds text. The free plan has 100 grabs a month. The Text plan ($9 once) makes grabs unlimited.</p>"],
      ],
      related: ['copy-text-from-image-mac', 'translate-text-on-screen-mac', 'translate-games-mac'],
    },

    // ───────────────────────────── G3
    {
      slug: 'translate-text-on-screen-mac',
      title: 'Translate Text on Your Mac Screen, in Any App',
      description: "Translate a screenshot, a photo or an app's menus on a Mac. Apple's built-in Translate and Live Text come first, then how to translate text you can't select.",
      h1: 'How to translate text on your screen on a Mac',
      crumb: 'Translate text on screen',
      updated: UPDATED,
      answer: `<p>If you can select the text, select it, Control-click and choose Translate: macOS shows the translation in a small popover. If the text is in an image open in Preview, Photos or Safari, select it with Live Text first and do the same. For text you can't select at all, such as a settings window in German or a screenshot someone sent you, Lector's <kbd>⌘⇧1</kbd> paints the translation over the original, in place.</p>`,
      media: { src: '/lector/assets/lector-translate-poster.webp', video: '/lector/assets/lector-translate.mp4', w: 1555, h: 1080, alt: 'A French newspaper article on a Mac. Lector paints the English translation over it, keeping the headline above the body text.', caption: 'A French article translated in place with ⌘⇧1.' },
      sections: [
        {
          h: "Selectable text: Apple's Translate",
          html: `<p>Apple's guide <a href="https://support.apple.com/guide/mac-help/translate-text-on-mac-mchldd8b3c15/mac">Translate text on Mac</a> covers this. Select the text in almost any app, Control-click, choose Translate, and pick a language. For a whole web page, Safari can translate the page itself in the languages it supports.</p>
<p>Languages you use often can be downloaded so translation works offline, under System Settings › General › Language &amp; Region › Translation Languages.</p>`,
        },
        {
          h: 'Text inside an image or a screenshot',
          html: `<p>Open the image in Preview or Photos, drag across the text with Live Text, Control-click and choose Translate. A screenshot works the same way once it's open in Preview.</p>
<p>Two lists limit this route. Live Text has to be able to read the script, and Apple's translator has to support the language pair. Hebrew is a good example: Apple translates it, but Live Text can't read it out of an image, so the chain breaks at the first step. The result also comes back in a popover, away from the picture, so you lose which line was which on a busy page.</p>`,
        },
        {
          h: "Text you can't select at all",
          html: `<p>This is where Lector comes in. Say an app opens its settings in German, like the Archive Utility window below. Press <kbd>⌘⇧1</kbd>, then press Space and click the window (or drag a box around part of it). Each label is replaced in place by its English translation, and the window still looks like a settings window.</p>
<p>The translation keeps the original's look as far as it can:</p>
<ul>
<li>Each paragraph is covered in its own background colour and rewritten in a matching text colour.</li>
<li>Text of the same size comes out the same size, bold stays bold, and headings stay above body text.</li>
<li>Labels stay centred on their buttons. Neighbouring text is translated together, so "Save" comes out as the button and not the verb "rescue".</li>
<li>Times, prices, keyboard shortcuts, code and web addresses stay as they are, and so does text already in your language.</li>
<li>Each paragraph is translated from its own language, so a chat in three languages comes out as three translations.</li>
</ul>
<p>Press <kbd>Space</kbd> to switch between the translation and the original. Drag across words and press <kbd>⌘C</kbd> to copy part of it, or press <kbd>⌘C</kbd> with nothing selected to copy all of it. If Lector guesses the language wrong, <kbd>Tab</kbd> tries the next likely one and Lector remembers your choice for that app.</p>`,
          media: { src: '/lector/assets/lector-settings-en.webp', w: 1600, h: 1000, alt: "macOS Archive Utility's settings window, originally in German, with every label translated to English in place.", caption: 'Archive Utility\'s German settings, translated in place. The bar under the capture says German to English.' },
        },
        {
          h: 'Picking the language you translate into',
          html: `<p>Choose it from the menu bar (Translate Into) or in Settings › Translation. The list puts the likeliest first: the language you use now, the ones you've translated into lately, and your Mac's languages and region. Chinese is offered as both Simplified and Traditional.</p>`,
        },
        {
          h: 'Where the translation comes from',
          html: `<p>Everything runs on your Mac. Lector uses Apple's on-device Translation, which gives the better result at about a second per sentence. An offline Opus-MT language pack drafts a full screen in about half a second, and Apple's translation replaces the draft as it arrives. Packs are 100 to 250 MB, and Lector downloads one on its own only for a language Apple's Translation doesn't cover. Offline translation between two languages that aren't English goes through English, which loses some nuance. When a language could only be translated by the rough many-language pack (Persian, for example), the bar under the capture says so.</p>`,
        },
      ],
      faq: [
        ['Does Lector send my text to a translation server?', "<p>No. Reading and translating both happen on your Mac. The only downloads are language packs from Hugging Face, and captured text is never stored or sent.</p>"],
        ['How many translations do I get for free?', '<p>10 a month on the free plan, 30 on Text ($9 once) and unlimited on Translate ($15 once). A translation counts when it starts.</p>'],
        ['Can I translate a whole web page this way?', "<p>For a web page, Safari's built-in page translation is quicker when it supports the language. Use <kbd>⌘⇧1</kbd> for text inside images on the page, or for languages Safari doesn't translate.</p>"],
      ],
      related: ['translate-games-mac', 'google-lens-mac', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── G4
    {
      slug: 'translate-games-mac',
      title: 'Playing a Japanese Game on Mac? Translate Its Text',
      description: 'Textractor is Windows only, so on a Mac you translate games by reading the screen. How to translate menus and dialogue, keep names straight, and where OCR fails.',
      h1: 'How to translate game text on a Mac',
      crumb: 'Translate games',
      updated: UPDATED,
      answer: `<p>Textractor, the usual tool for pulling text out of visual novels, is Windows only, so on a Mac you translate a game by reading the screen. The free way is to point Google Lens on your phone at the monitor, or to screenshot the dialogue and use Live Text in Preview. Lector does it on the Mac itself: press <kbd>⌘⇧1</kbd> over the dialogue box or menu, and the translation is drawn over the original text.</p>`,
      media: { src: '/lector/assets/lector-demo-poster.webp', video: '/lector/assets/lector-demo.mp4', w: 1728, h: 1080, alt: 'A Japanese RPG menu and dialogue box on a Mac, translated into English in place by Lector.', caption: 'A Japanese RPG menu, translated in place with ⌘⇧1.' },
      sections: [
        {
          h: 'Check the free options first',
          html: `<p>Before anything else, look at the game's language settings and its store page. Some releases include an English text option that's easy to miss.</p>
<p>If there isn't one, two free routes work on any game:</p>
<ul>
<li><strong>Your phone.</strong> Google Lens in the Google app translates whatever the camera sees. It's fine for a menu you'll read once, and tiring for a 40-hour story.</li>
<li><strong>Screenshot and Live Text.</strong> Press <kbd>⌘⇧4</kbd>, open the screenshot in Preview, select the Japanese with Live Text, Control-click and choose Translate. Live Text reads Japanese and Chinese, so this works, but it's several steps per line of dialogue.</li>
</ul>`,
        },
        {
          h: 'Translate a menu or a dialogue box in place',
          html: `<p>With Lector running, press <kbd>⌘⇧1</kbd> and drag a box around the dialogue box. Or press Space and click the game's window to translate everything in it at once. The English replaces the Japanese inside each box, at the same size, and numbers such as HP 248 / 310 stay as they are.</p>
<p>Press <kbd>Space</kbd> to see the Japanese again, and <kbd>Esc</kbd> or a click outside to go back to playing. Lector only captures when you press the shortcut, so it doesn't take anything from the game while you play. It reads pixels, so it works the same whether the game is native, runs through a compatibility layer or sits in an emulator window.</p>`,
        },
        {
          h: 'Teach it the game',
          html: `<p>Games are hard for language detection: a menu full of two-character kanji labels could be Japanese or Chinese. If Lector guesses wrong, press <kbd>Tab</kbd> to try the next likely language. It remembers your choice for that app, so a Japanese game stays Japanese next time. The remembered language only decides text Lector can't tell for itself, like a short label or kanji with no kana.</p>
<p>Names are the other problem. A character called Cloud can come out as weather. Right-click the name in the original (press <kbd>Space</kbd> over a translation to see it) and choose Keep as Written, or Always Translate As… to give it one spelling. Each game gets its own glossary, listed under Settings › Glossary. Lector also offers to keep names that keep turning up (press <kbd>N</kbd>), but that works best in languages written with capitals and rarely finds Japanese names, so for a Japanese game add the main cast yourself.</p>`,
        },
        {
          h: 'Learning Japanese while you play',
          html: `<p>Right-click a word over a translation or a grab and choose Look Up. A small window shows the reading (kana over kanji), the translation into your language and what your Mac's dictionaries say. Select several words on one line first to look them up together. Look Up doesn't count as a translation, so it doesn't use up the free plan's 10 translations a month.</p>`,
        },
        {
          h: 'Where it struggles',
          html: `<p>Be realistic about OCR on games. Heavily stylized fonts sometimes read badly or not at all, and that shows up as an odd translation. Vertical Japanese doesn't read reliably, which rules out most manga-style text boxes. Things that help: play in a larger window, turn up the in-game text size if there's an option, and capture just the text box rather than the whole scene.</p>`,
        },
      ],
      faq: [
        ['Does it translate automatically as the dialogue advances?', '<p>Each <kbd>⌘⇧1</kbd> translates once. The Translate plan includes a live translation mode (<kbd>⌘⇧9</kbd>) that is still in beta: it can misread stylized fonts and miss lines that are on screen for less than about a second.</p>'],
        ['Will it work with Steam games or games in CrossOver?', "<p>Lector reads what's on screen, so how the game runs doesn't matter, as long as macOS can capture the window.</p>"],
        ['Which plan suits a long game?', '<p>The free plan has 10 translations a month and Text has 30. For a story-heavy game, Translate ($15 once) is the one with unlimited translations.</p>'],
      ],
      related: ['translate-text-on-screen-mac', 'google-lens-mac', 'copy-text-from-video-mac'],
    },

    // ───────────────────────────── G5
    {
      slug: 'google-lens-mac',
      title: 'Is There Google Lens for Mac? What to Use Instead',
      description: 'Google makes no Lens app for macOS. How to use Lens in Chrome on a Mac, what it can and can\'t see, and how to get Lens-style translation in every other app.',
      h1: 'Google Lens on a Mac',
      crumb: 'Google Lens for Mac',
      updated: UPDATED,
      answer: `<p>There's no Google Lens app for macOS. On a Mac, Lens is part of Chrome: right-click an image and choose Search with Google Lens, or choose Search this tab with Google Lens from Chrome's menu. It only sees what's inside that Chrome tab, and it sends a screenshot to Google. For Lens-style translation painted over text in other apps, Lector does it on your Mac with <kbd>⌘⇧1</kbd>.</p>`,
      media: { src: '/lector/assets/lector-translate-done.webp', w: 1555, h: 1080, alt: 'A French news article on a Mac with its headline and paragraphs replaced in place by an English translation.', caption: 'Lens-style translation outside the browser: a French article after ⌘⇧1.' },
      sections: [
        {
          h: 'Use Lens in Chrome',
          html: `<p>Google's help page <a href="https://support.google.com/chrome/answer/15086890?hl=en&amp;co=GENIE.Platform%3DDesktop">Search with Google Lens in Chrome</a> lists the steps. Google has to be Chrome's default search engine.</p>
<ol>
<li>Open the page in Chrome.</li>
<li>Click the three-dot More menu and choose Search this tab with Google Lens, or right-click the page and choose the same.</li>
<li>Click, highlight text, or drag a box anywhere on the page. Results open in the side panel.</li>
</ol>
<p>For a single picture, right-click it and choose Search with Google Lens. Google lists copying and translating text among the things Lens does, alongside visual search. You can pin the Lens button to Chrome's toolbar if you use it often.</p>`,
        },
        {
          h: 'What Lens in Chrome can\'t reach',
          html: `<p>Lens in Chrome works on web pages. It doesn't see the rest of your Mac: a PDF open in Preview, a desktop app's settings, a game, a video in another player, or Safari. The workaround is to take a screenshot and upload it to Google Images in any browser, which runs the picture through Lens. That works, at the cost of a file and an upload per screenshot.</p>
<p>Privacy is the other difference. Google's page says that when you use Lens on a page, a screenshot of the page and page data are sent to Google, and the part you select is sent to Google Search, where it shows up in your Google activity.</p>`,
        },
        {
          h: 'Lens-style translation in any Mac app',
          html: `<p>The Lens feature most people want on a Mac is the translation that sits on top of the original text. Lector does that for anything on the screen. Press <kbd>⌘⇧1</kbd>, drag a box (or press Space and click a window), and each paragraph is covered with its own background colour and rewritten in your language in a matching colour, at the original's size. Headings stay headings. Labels stay centred on their buttons.</p>
<p>You can copy from the translation the same way you'd copy text: drag across words and press <kbd>⌘C</kbd>, or double-click a paragraph. <kbd>Space</kbd> flips to the original and back.</p>
<p>The text is read and translated on the Mac. Lector captures only when you press a shortcut, and the capture is deleted as soon as it's read.</p>`,
        },
        {
          h: 'What Lens does that Lector doesn\'t',
          html: `<p>Lens is a visual search engine. It identifies plants and landmarks, finds where to buy a shirt in a photo, and answers questions about a page. Lector only reads text: it copies it or translates it. If you need visual search, Lens in Chrome or on your phone is the tool. If what you want from Lens is reading and translating text in Mac apps, Lector covers that without a browser.</p>
<p>For copying rather than translating, Lector's <kbd>⌘⇧2</kbd> grabs text from any part of the screen. The <a href="/lector/guides/copy-text-from-image-mac/">guide to copying text from an image</a> covers it, and so does the built-in Live Text route.</p>`,
        },
      ],
      faq: [
        ['Is Google Lens free on a Mac?', '<p>Yes. It\'s built into Chrome and needs Google set as Chrome\'s default search engine.</p>'],
        ['Can I use Google Lens in Safari?', '<p>Not directly. Safari has Live Text for text in images, or you can upload a screenshot to Google Images, which searches it with Lens.</p>'],
        ['Does Lector need an internet connection?', "<p>Reading and translating happen on the Mac. Lector downloads a language pack only for a language Apple's Translation doesn't cover, and checks a license key when you enter one.</p>"],
      ],
      related: ['translate-text-on-screen-mac', 'translate-games-mac', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── G6
    {
      slug: 'live-text-languages',
      title: 'Which Languages Does Live Text Read on a Mac?',
      description: "Live Text's languages as of December 2026: what it reads, the scripts it leaves out (Arabic, Hebrew, Greek, Hindi, Persian, Urdu) and how to read them on a Mac.",
      h1: 'Live Text languages on the Mac, and how to read the missing ones',
      crumb: 'Live Text languages',
      updated: UPDATED,
      answer: `<p>Apple's feature-availability pages list the languages Live Text reads. The longer list (on Apple's iPhone page) covers English, Chinese, Cantonese, Japanese, Korean, French, German, Italian, Spanish, Portuguese, Russian, Ukrainian, Thai, Vietnamese, Turkish and a group of other European languages. Neither Apple list includes Arabic, Hebrew, Persian, Urdu, Greek or Hindi. For those scripts you need another tool, such as Google Drive's free OCR for files or Lector for text on screen.</p>`,
      sections: [
        {
          h: "Apple's list",
          html: `<p>Apple publishes Live Text languages on its <a href="https://www.apple.com/macos/feature-availability/#live-text">macOS feature-availability page</a> and its <a href="https://www.apple.com/ios/feature-availability/#live-text-live-text">iPhone page</a>. The two differ. On December 1, 2026 the macOS page listed Chinese (Simplified and Traditional), Cantonese, regional English, regional French, German, Italian and Brazilian Portuguese. The iPhone page lists all of those plus Japanese, Korean, Spanish, European Portuguese, Russian, Ukrainian, Thai, Vietnamese, Turkish, Indonesian, Malay, Czech, Danish, Dutch, Norwegian, Polish, Romanian and Swedish. Live Text on a current Mac reads Japanese and Korean, so the iPhone list is the better guide.</p>
<p>Apps that call Apple's text recognizer directly report a slightly different set. TextSniper's App Store listing says Arabic arrived in macOS Sequoia, and Finnish, Hindi and Marathi in macOS 27 Golden Gate. So a current Mac may read some Arabic or Hindi even though Apple's Live Text lists don't name them. Hebrew, Persian, Urdu, Greek, Georgian and Armenian appear in none of these lists.</p>`,
          table: {
            head: ['Script or language', "Apple's Live Text lists", 'Lector'],
            rows: [
              ['Latin-script European languages', 'Yes', "Yes (Apple's Vision)"],
              ['Chinese, Japanese, Korean', 'Yes (horizontal text)', 'Yes, horizontal. Vertical Japanese is unreliable'],
              ['Russian, Ukrainian', 'Yes (iPhone list)', 'Yes. Serbian and Macedonian are told apart from Russian and Bulgarian'],
              ['Thai, Vietnamese', 'Yes (iPhone list)', 'Yes'],
              ['Arabic', 'Not listed', 'Yes'],
              ['Persian, Urdu', 'Not listed', 'Yes, told apart from Arabic by their own letters'],
              ['Hebrew', 'Not listed', 'Yes, with or without vowel points'],
              ['Greek', 'Not listed', 'Yes'],
              ['Hindi, Bengali, Tamil and other Indic scripts', 'Not listed', 'Yes'],
              ['Georgian, Armenian, Khmer, Ethiopic', 'Not listed', 'Yes'],
            ],
            note: 'Apple lists checked December 1, 2026 on <a href="https://www.apple.com/macos/feature-availability/#live-text">apple.com/macos/feature-availability</a> and <a href="https://www.apple.com/ios/feature-availability/#live-text-live-text">apple.com/ios/feature-availability</a>.',
          },
        },
        {
          h: "Can you add a language to Live Text?",
          html: `<p>No. Live Text's languages come with macOS, and Apple adds them in new releases. Changing your Mac's language doesn't extend what Live Text can read. If the script you need isn't covered, the options are an online OCR service or an app that brings its own recognizer.</p>`,
        },
        {
          h: 'Free OCR for scripts Live Text skips',
          html: `<p>Google Drive reads text out of image files and PDFs in a long list of languages, including Arabic, Hebrew, Persian, Urdu, Greek, Hindi, Georgian, Armenian and Khmer. Upload the file, right-click it in Drive and choose Open with › Google Docs. Google's <a href="https://support.google.com/drive/answer/176692?hl=en">help page</a> sets the limits: files of 2 MB or less, text at least 10 pixels high, and the page right side up. Bold and line breaks usually survive, while tables and columns usually don't. The file goes to Google, so it suits documents you're fine uploading.</p>`,
        },
        {
          h: 'How Lector reads them on screen',
          html: `<p>Lector uses two recognizers. Apple's Vision handles Latin, Cyrillic, Chinese, Japanese, Korean and the rest of its set, including short labels like menu items. A bundled Tesseract reads the scripts Vision can't, including Hebrew, Arabic, Persian, Urdu, the Indic scripts, Greek, Georgian, Armenian, Thai, Khmer and Ethiopic. A page that mixes scripts is read line by line in each one, so a Greek quotation inside an English paragraph, or Hebrew next to Arabic, comes out whole.</p>
<p>Persian and Urdu need a specific fix. Apple's recognizer reads them as Arabic and writes the nearest Arabic letter, so چ comes out as ج. Lector looks for the letters Arabic doesn't have and, when it finds them, uses the reading that kept them. The same check tells Serbian apart from Russian.</p>
<p>All of this happens on the Mac, and nothing you capture is uploaded. Press <kbd>⌘⇧2</kbd> to copy, or <kbd>⌘⇧1</kbd> to translate. Reading a script and translating it are separate: a language Apple's Translation doesn't cover gets an offline pack, and the bar under the capture says when that result is rough.</p>`,
        },
      ],
      faq: [
        ['Does Live Text support Arabic?', "<p>Arabic isn't on Apple's Live Text lists. TextSniper, which uses Apple's recognizer, lists Arabic from macOS Sequoia, so results on a current Mac vary. Lector reads Arabic with its bundled recognizer.</p>"],
        ['Does Live Text read Greek or Hebrew?', '<p>Neither is on Apple\'s lists. For Hebrew specifically, see the <a href="/lector/guides/hebrew-ocr-mac/">Hebrew OCR guide</a>.</p>'],
        ['Does Lector read handwriting in these scripts?', "<p>No. Handwriting doesn't read reliably in any script, and neither does vertical Japanese.</p>"],
        ['Is a TextSniper-style app any better for these languages?', '<p>Apps built on Apple\'s recognizer read the same set as Live Text. <a href="/lector/vs/textsniper/">Lector vs TextSniper</a> compares the two side by side.</p>'],
      ],
      related: ['hebrew-ocr-mac', 'copy-text-from-image-mac', 'textsniper'],
    },

    // ───────────────────────────── G7
    {
      slug: 'hebrew-ocr-mac',
      title: 'Hebrew OCR on a Mac, With or Without Niqqud',
      description: "Live Text can't read Hebrew. How to copy Hebrew text from an image, a scan or the screen on a Mac, keep right-to-left order, and translate Hebrew in place.",
      h1: 'Hebrew OCR on a Mac',
      crumb: 'Hebrew OCR',
      updated: UPDATED,
      answer: `<p>macOS has no built-in way to read Hebrew out of an image: Hebrew isn't on Apple's Live Text list. For a file, Google Drive's Open with Google Docs reads Hebrew for free. For Hebrew on screen, such as a scanned page, a video or an app, Lector reads it with or without niqqud, pastes it in the right order, and can translate it in place.</p>`,
      sections: [
        {
          h: 'What macOS does with Hebrew',
          html: `<p>Apple's Live Text languages (listed on its <a href="https://www.apple.com/macos/feature-availability/#live-text">feature-availability page</a>) don't include Hebrew, so drag-selecting Hebrew in a photo in Preview or Photos gets you nothing usable. Apps built on Apple's recognizer inherit the gap: neither TextSniper's language list nor Text Lens's includes Hebrew.</p>
<p>Translation is a different story. Apple's system-wide Translation supports Hebrew, so Hebrew text you <em>can</em> select, on a web page or in an email, can be translated with Control-click › Translate. The missing piece is only getting Hebrew out of pixels.</p>`,
        },
        {
          h: 'Free OCR for Hebrew files',
          html: `<p>If you have the file, Google Drive reads Hebrew:</p>
<ol>
<li>Upload the image or PDF to Google Drive.</li>
<li>Right-click it and choose Open with › Google Docs.</li>
<li>Google Docs opens a new document with the text it read.</li>
</ol>
<p>Per <a href="https://support.google.com/drive/answer/176692?hl=en">Google's help page</a>, the file should be 2 MB or less with text at least 10 pixels high, and lists, tables and columns usually don't survive. That's fine for a letter or an article, and weak for a two-column siddur page. For whole scanned books, document OCR apps that handle Hebrew exist; check their Hebrew support on the vendor's own page before you buy.</p>`,
        },
        {
          h: 'Copy Hebrew from the screen with Lector',
          html: `<p>Lector bundles Tesseract for the scripts Apple's recognizer skips, and Hebrew is one of them. Press <kbd>⌘⇧2</kbd>, drag a box over the Hebrew, and pick the words you want.</p>
<ul>
<li><strong>Niqqud.</strong> Lector reads Hebrew with or without vowel points, so a children's book, a pointed prayer text and a newspaper all work.</li>
<li><strong>Order.</strong> Words come out right to left, which is also the order Hebrew is stored in, so the text pastes correctly into a Hebrew document. Blocks of text that sit side by side are ordered right to left as well.</li>
<li><strong>Mixed lines.</strong> A Hebrew sentence with "iPhone 15" in the middle is read line by line in each script, and the English part isn't duplicated.</li>
<li><strong>Hebrew next to Arabic.</strong> Each line is read in its own script, so a bilingual sign or a page that quotes both comes out whole.</li>
</ul>
<p>Nothing leaves the Mac. That matters for a scanned ID or a bank letter you'd rather not upload to an online OCR site.</p>`,
        },
        {
          h: 'Translating from Hebrew, and into Hebrew',
          html: `<p>Press <kbd>⌘⇧1</kbd> over a Hebrew news page, a government form or an Israeli app, and the translation is drawn over each paragraph in your language. <kbd>Space</kbd> flips back to the Hebrew.</p>
<p>The other direction works too. Translating an English page into Hebrew, Lector keeps one shared right edge for each column, so the result reads like a Hebrew page instead of English text flipped over. On a Mac set up for Israel, Hebrew is offered near the top of the Translate Into list.</p>
<p>Right-click a word and choose Look Up to see its translation and what your Mac's dictionaries say. Look Up shows no romanization for Hebrew, because one written without vowels wouldn't tell you how to say the word.</p>`,
        },
        {
          h: 'Limits',
          html: `<p>Handwritten Hebrew doesn't read reliably, so a handwritten note or a cursive letter is a job for a person. Decorative display fonts can misread. As with any OCR, larger and sharper text reads better: zoom a scan to full size before you capture it.</p>`,
        },
      ],
      faq: [
        ['Does Live Text read Hebrew?', "<p>No. Hebrew isn't on Apple's Live Text language list, on the Mac or on iPhone.</p>"],
        ['Can I translate Hebrew on my Mac for free?', '<p>Yes, if you can select the text: Control-click it and choose Translate. For Hebrew inside an image, use Google Drive\'s OCR first, or Lector\'s free plan, which includes 10 translations a month.</p>'],
        ['Can Lector read a page with both Hebrew and Arabic?', '<p>Yes. A page that mixes scripts is read line by line in each one.</p>'],
      ],
      related: ['live-text-languages', 'translate-text-on-screen-mac', 'copy-text-from-image-mac'],
    },
  ],

  vs: [
    // ───────────────────────────── V1
    {
      slug: 'textsniper',
      title: 'Lector vs TextSniper: Which Mac OCR App to Get',
      description: 'TextSniper and Lector both copy text off your Mac screen with ⌘⇧2. Compared on price, languages, translation, QR codes and macOS support, as of December 2026.',
      h1: 'Lector vs TextSniper',
      crumb: 'vs TextSniper',
      updated: UPDATED,
      answer: `<p>Both are menu-bar apps that copy text off the screen with a shortcut, and both are paid once. TextSniper is the better pick if you need QR and barcode scanning, text-to-speech, vertical Chinese or Japanese, capture from your iPhone camera, or support for a Mac older than macOS 15. Lector is the better pick if you want translation drawn over the screen, need Hebrew, Greek, Persian or another script Apple's recognizer skips, or want a free plan to start with.</p>`,
      sections: [
        {
          h: 'Feature by feature',
          html: `<p>TextSniper's facts come from its website and its Mac App Store listing. Lector's come from its own page.</p>`,
          table: {
            head: ['', 'Lector', 'TextSniper'],
            rows: [
              ['Price', 'Free plan; Text $9 once; Translate $15 once', '$7.99 (1 Mac), $9.99 (3 Macs) on its site; App Store $5.99 during a sale'],
              ['Updates', 'Included with paid plans', 'Major upgrades cost extra'],
              ['Try before buying', 'Free plan: 100 grabs and 10 translations a month', '7-day money-back guarantee'],
              ['macOS', '15 or later', '12 or later'],
              ['Text recognition', "Apple's Vision plus a bundled Tesseract", "Apple's recognizer; languages depend on your macOS version"],
              ['Hebrew, Greek, Persian, Urdu, Georgian, Armenian, Khmer', 'Yes', 'Not in its language list'],
              ['Arabic, Hindi', 'Yes', 'Arabic from macOS Sequoia; Hindi from macOS 27'],
              ['Vertical Chinese, Japanese, Korean', 'Unreliable', 'Yes'],
              ['Translation', 'Painted over the original, in place', 'Not listed on its site or App Store page'],
              ['Pick some words out of a capture', 'Yes', 'Copies the whole selection'],
              ['QR codes and barcodes', 'No', 'Yes'],
              ['Text to speech', 'No', 'Yes'],
              ['iPhone or iPad camera capture', 'No', 'Yes'],
              ['Default shortcut', '⌘⇧2 (grab), ⌘⇧1 (translate)', '⌘⇧2'],
              ['Data', 'On device, no analytics', 'On device; App Store says Data Not Collected'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://textsniper.app/">textsniper.app</a> and the <a href="https://apps.apple.com/us/app/textsniper/id1528890965">TextSniper App Store page</a> (version 1.13.1).',
          },
        },
        {
          h: 'Where TextSniper is the better pick',
          html: `<p>TextSniper does more around plain text capture. If you scan QR codes from your screen, have text read aloud, or pull text from Japanese or Chinese written top to bottom, it handles all three and Lector doesn't. It also takes text from your iPhone or iPad camera, so a paper page can go straight to the Mac. And it runs on macOS 12, while Lector needs macOS 15.</p>
<p>If you only ever copy English or another language Apple reads, and never need translation, TextSniper's single purchase covers you.</p>`,
        },
        {
          h: 'Where Lector is the better pick',
          html: `<p>Translation is the main difference. Lector's <kbd>⌘⇧1</kbd> paints the translation over the original text at the same size and weight, so a settings window or a game menu stays readable in place. After a grab, <kbd>Tab</kbd> translates what you grabbed without capturing again. TextSniper's own pages don't list translation.</p>
<p>Scripts are the second. Because TextSniper uses Apple's recognizer, its language list follows macOS and doesn't include Hebrew, Greek, Persian or Urdu. Lector reads those with a bundled Tesseract, and tells Persian and Urdu apart from Arabic by their own letters. The <a href="/lector/guides/live-text-languages/">Live Text languages guide</a> has the full picture.</p>
<p>Lector also lets you pick words: a multi-line capture lights up its words, and you drag across only the ones you need. And the free plan means you can use it for a month before deciding.</p>`,
        },
        {
          h: 'Running both',
          html: `<p>Some people keep TextSniper for QR codes and add Lector for translation. Both use <kbd>⌘⇧2</kbd> by default, so change one. In Lector it's under Settings › General. In TextSniper, click its menu-bar icon and choose Change Shortcut.</p>`,
        },
      ],
      faq: [
        ['Does TextSniper translate text?', "<p>Translation isn't listed on TextSniper's website or its App Store page as of December 1, 2026. You can copy text with it and paste it into a translator.</p>"],
        ['Does TextSniper read Hebrew?', "<p>Hebrew isn't in TextSniper's language list, which follows the macOS version. Lector reads Hebrew with or without vowel points.</p>"],
        ['Which is cheaper?', '<p>For copying text only, TextSniper\'s single-Mac license is $7.99 and Lector Text is $9. Lector has a free plan, and its paid plans include updates. TextSniper charges for major upgrades.</p>'],
      ],
      related: ['live-text', 'live-text-languages', 'copy-text-from-image-mac'],
    },

    // ───────────────────────────── V2
    {
      slug: 'live-text',
      title: 'Is Live Text Enough? Live Text vs Lector on Mac',
      description: 'Live Text is free and built into macOS. Where it covers you (Photos, Preview, Safari, paused video) and where a screen OCR app like Lector does more.',
      h1: 'Live Text vs Lector',
      crumb: 'vs Live Text',
      updated: UPDATED,
      answer: `<p>For a photo or image open in Photos, Preview or Safari, or a paused video in Apple's apps, Live Text is enough and costs nothing. Lector is for text Live Text can't reach: buttons, menus, games and windows in any app, scripts that aren't on Apple's list such as Hebrew and Greek, and translation drawn over the original instead of in a popover.</p>`,
      sections: [
        {
          h: 'What Live Text does well',
          html: `<p>Live Text is already on your Mac and needs no setup. In Photos, Preview and Safari you drag across text in a picture and copy it. Since macOS Ventura it also works on <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">paused video frames</a>. It recognizes phone numbers, email addresses, street addresses and links, so you can call, write or open a map straight from a photo. Control-click a selection for Look Up and Translate.</p>
<p>There's no monthly limit and no permission to grant, and it works on your whole photo library without capturing anything.</p>`,
        },
        {
          h: 'Where Live Text stops',
          html: `<p>Live Text works inside the apps that support it, on images. A greyed-out label in a settings window, a game menu, a chart in a desktop app, or a picture in an app that hasn't adopted Live Text gives you nothing to select. The workaround is a screenshot opened in Preview, which is a file and four steps for each snippet.</p>
<p>Languages are the second limit. Apple's Live Text list leaves out Arabic, Hebrew, Persian, Urdu, Greek and Hindi. And Live Text's Translate shows the result in a popover, away from the picture, which is hard to follow on a page with many lines.</p>`,
        },
        {
          h: 'Side by side',
          html: `<p>Live Text's details come from Apple's documentation. Lector's come from its own page.</p>`,
          table: {
            head: ['', 'Lector', 'Live Text'],
            rows: [
              ['Price', 'Free plan (100 grabs, 10 translations a month); $9 or $15 once', 'Free, part of macOS'],
              ['Where it works', 'Any part of the screen, in any app', 'Images in apps that support it, such as Photos, Preview, Safari and Quick Look; paused video in Apple\'s apps'],
              ['How you start', '⌘⇧2 to copy, ⌘⇧1 to translate, then drag a box', 'Hover over text in an image and drag'],
              ['Hebrew, Greek, Persian, Urdu', 'Yes', 'Not on Apple\'s list'],
              ['Translation', 'Painted over the original, same size and weight', 'Popover with the translated text'],
              ['Pick words from a capture', 'Yes', 'Yes, by selecting'],
              ['Call a number, open an address', 'No', 'Yes'],
              ['Permission needed', 'Screen Recording', 'None'],
              ['macOS', '15 or later', 'Built in since macOS Monterey; video since Ventura'],
            ],
            note: 'Checked December 1, 2026 on <a href="https://support.apple.com/guide/safari/interact-with-text-in-a-picture-ibrw20183ad7/mac">support.apple.com (Live Text in Safari)</a>, <a href="https://www.apple.com/macos/feature-availability/#live-text">apple.com/macos/feature-availability</a> and <a href="https://www.apple.com/newsroom/2022/06/macos-ventura-brings-powerful-productivity-tools-new-continuity-features-to-mac/">Apple Newsroom (macOS Ventura)</a>.',
          },
        },
        {
          h: 'Where Live Text is the better pick',
          html: `<p>If your text is mostly in photos and screenshots you open anyway, and in a language on Apple's list, stay with Live Text. It's already there, it turns phone numbers and addresses into actions, which Lector doesn't, and it doesn't need Screen Recording access. Translating a menu photo from a trip is a Live Text job.</p>`,
        },
        {
          h: 'Where Lector earns its place',
          html: `<p>Lector is worth it when you keep hitting Live Text's edges: copying from apps that won't let you select, translating an app or a game that's in another language, or reading Hebrew, Arabic, Persian or Greek. <kbd>⌘⇧2</kbd> works on whatever is on screen, and <kbd>⌘⇧1</kbd> rewrites each paragraph in your language where it sits, keeping headings above body text and labels centred on buttons. The <a href="/lector/guides/translate-text-on-screen-mac/">screen translation guide</a> shows it on a German settings window.</p>
<p>Lector doesn't replace Live Text on your Mac; the two work side by side. If you're comparing paid screen OCR apps instead, see <a href="/lector/vs/textsniper/">Lector vs TextSniper</a>.</p>`,
        },
      ],
      faq: [
        ['Is Live Text enough for copying text on a Mac?', "<p>For images in Photos, Preview and Safari, yes. For text in other apps, in games, or in scripts Apple doesn't read, you need a screen OCR tool.</p>"],
        ['Why can\'t I select text in some apps with Live Text?', '<p>Live Text works only in apps that support it, and only on images. Text drawn by an app that doesn\'t support it can\'t be selected that way.</p>'],
        ['Does Lector replace Live Text?', '<p>It covers what Live Text can\'t reach. Live Text still has things Lector lacks, such as calling a phone number from a photo.</p>'],
      ],
      related: ['textsniper', 'copy-text-from-image-mac', 'live-text-languages'],
    },
  ],
};
